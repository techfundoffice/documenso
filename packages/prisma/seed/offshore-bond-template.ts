import fs from 'node:fs';
import path from 'node:path';

import {
  OFFSHORE_COMPANY_EMAIL,
  OFFSHORE_INVESTOR_EMAIL,
  offshoreTemplateFields,
} from '@documenso/lib/constants/offshore-bond-template';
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

const TEMPLATE_TITLE = 'DRAFT Regulation S Offshore Perpetual Bond and Subscription Agreement';
const TEMPLATE_EXTERNAL_ID = 'offshore-regulation-s-subscription-template-v1';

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
    console.log('[OFFSHORE SEED]: Seeded administrator not found; skipping offshore template');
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
    console.log(`[OFFSHORE SEED]: Template already exists (${existingTemplate.id})`);
    return;
  }

  const agreementPdf = fs
    .readFileSync(path.join(__dirname, '../../../assets/offshore-perpetual-bond-subscription-agreement.pdf'))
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
        'Review the completed agreement carefully. By signing, the Investor adopts the offshore certifications on the Investor execution page. This draft requires securities-counsel approval before use.',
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
          title: 'Regulation S Offshore Perpetual Bond and Subscription Agreement',
          documentDataId: documentData.id,
          order: 1,
        },
      },
      recipients: {
        create: [
          {
            email: OFFSHORE_INVESTOR_EMAIL,
            name: 'Investor',
            token: nanoid(),
            signingOrder: 1,
            role: RecipientRole.SIGNER,
            sendStatus: SendStatus.NOT_SENT,
            signingStatus: SigningStatus.NOT_SIGNED,
            readStatus: ReadStatus.NOT_OPENED,
          },
          {
            email: OFFSHORE_COMPANY_EMAIL,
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
    throw new Error('Offshore template requires an envelope item');
  }

  for (const field of offshoreTemplateFields) {
    const recipient = template.recipients.find((item) => item.email === field.recipientEmail);

    if (!recipient) {
      throw new Error(`Offshore template recipient not found: ${field.recipientEmail}`);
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

  console.log(`[OFFSHORE SEED]: Created ${TEMPLATE_TITLE} (${template.id}) with ${offshoreTemplateFields.length} fields`);
};
