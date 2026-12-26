import fs from 'node:fs';
import path from 'node:path';

import {
  AIAC_COMPANY_EMAIL,
  AIAC_PURCHASER_EMAIL,
  aiacTemplateFields,
} from '@documenso/lib/constants/ai-acquisition-coin-template';
import { incrementTemplateId } from '@documenso/lib/server-only/envelope/increment-id';
import { SignatureLevel } from '@documenso/lib/types/signature-level';
import { nanoid, prefixedId } from '@documenso/lib/universal/id';

import { prisma } from '..';
import {
  DocumentDataType,
  DocumentDistributionMethod,
  DocumentSigningOrder,
  DocumentSource,
  DocumentStatus,
  EnvelopeType,
  ReadStatus,
  RecipientRole,
  SendStatus,
  SigningStatus,
} from '../client';

const TEMPLATE_TITLE = 'Regulation S Subscription Agreement for the Cloud Computer AI Acquisition Coin Initial Coin Offering';
const TEMPLATE_EXTERNAL_ID = 'aiac-regulation-s-subscription-template-v1';

export const seedDatabase = async () => {
  const admin = await prisma.user.findFirst({
    where: {
      email: 'admin@documenso.com',
    },
    include: {
      ownedOrganisations: {
        include: {
          teams: {
            orderBy: {
              id: 'asc',
            },
            take: 1,
          },
        },
      },
    },
  });

  const teamId = admin?.ownedOrganisations[0]?.teams[0]?.id;

  if (!admin || !teamId) {
    console.log('[AIAC SEED]: Seeded administrator not found; skipping AI Acquisition Coin template');
    return;
  }

  const existingTemplate = await prisma.envelope.findFirst({
    where: {
      externalId: TEMPLATE_EXTERNAL_ID,
      teamId,
      type: EnvelopeType.TEMPLATE,
      deletedAt: null,
    },
    select: {
      id: true,
    },
  });

  if (existingTemplate) {
    console.log(`[AIAC SEED]: Template already exists (${existingTemplate.id})`);
    return;
  }

  const agreementPdf = fs
    .readFileSync(path.join(__dirname, '../../../assets/ai-acquisition-coin-subscription-agreement.pdf'))
    .toString('base64');

  const documentData = await prisma.documentData.create({
    data: {
      type: DocumentDataType.BYTES_64,
      data: agreementPdf,
      initialData: agreementPdf,
    },
  });

  const templateId = await incrementTemplateId();

  const documentMeta = await prisma.documentMeta.create({
    data: {
      subject: TEMPLATE_TITLE,
      message:
        'Review the completed agreement carefully. By signing, the Purchaser makes the Regulation S certifications in Section 3.',
      signingOrder: DocumentSigningOrder.SEQUENTIAL,
      distributionMethod: DocumentDistributionMethod.EMAIL,
    },
  });

  const template = await prisma.envelope.create({
    data: {
      id: prefixedId('envelope'),
      secondaryId: templateId.formattedTemplateId,
      externalId: TEMPLATE_EXTERNAL_ID,
      internalVersion: 2,
      signatureLevel: SignatureLevel.SES,
      type: EnvelopeType.TEMPLATE,
      status: DocumentStatus.DRAFT,
      title: TEMPLATE_TITLE,
      source: DocumentSource.TEMPLATE,
      userId: admin.id,
      teamId,
      documentMetaId: documentMeta.id,
      envelopeItems: {
        create: {
          id: prefixedId('envelope_item'),
          title: 'Regulation S Subscription Agreement for the Cloud Computer AI Acquisition Coin Initial Coin Offering',
          documentDataId: documentData.id,
          order: 1,
        },
      },
      recipients: {
        create: [
          {
            email: AIAC_PURCHASER_EMAIL,
            name: 'Purchaser',
            token: nanoid(),
            signingOrder: 1,
            role: RecipientRole.SIGNER,
            sendStatus: SendStatus.NOT_SENT,
            signingStatus: SigningStatus.NOT_SIGNED,
            readStatus: ReadStatus.NOT_OPENED,
          },
          {
            email: AIAC_COMPANY_EMAIL,
            name: 'Company Signatory',
            token: nanoid(),
            signingOrder: 2,
            role: RecipientRole.SIGNER,
            sendStatus: SendStatus.NOT_SENT,
            signingStatus: SigningStatus.NOT_SIGNED,
            readStatus: ReadStatus.NOT_OPENED,
          },
        ],
      },
    },
    include: {
      recipients: true,
      envelopeItems: true,
    },
  });

  const envelopeItemId = template.envelopeItems[0]?.id;

  if (!envelopeItemId) {
    throw new Error('AI Acquisition Coin template requires an envelope item');
  }

  for (const field of aiacTemplateFields) {
    const recipient = template.recipients.find((item) => item.email === field.recipientEmail);

    if (!recipient) {
      throw new Error(`AI Acquisition Coin template recipient not found: ${field.recipientEmail}`);
    }

    await prisma.field.create({
      data: {
        envelopeId: template.id,
        envelopeItemId,
        recipientId: recipient.id,
        type: field.type,
        page: field.page,
        positionX: field.positionX,
        positionY: field.positionY,
        width: field.width,
        height: field.height,
        customText: '',
        inserted: false,
        fieldMeta: field.fieldMeta,
      },
    });
  }

  console.log(`[AIAC SEED]: Created ${TEMPLATE_TITLE} (${template.id}) with ${aiacTemplateFields.length} fields`);
};
