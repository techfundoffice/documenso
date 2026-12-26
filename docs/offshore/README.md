# Offshore Regulation S package

Issuer-supplied offshore materials added to this Documenso fork.

## AI Acquisition Coin (current)

- `ai-acquisition-coin-subscription-agreement.md` — editable Regulation S-only subscription agreement for the AI Acquisition Coin (AIAC), issued by Cloud Computer AI Inc., with Schedule A.
- `../../assets/ai-acquisition-coin-subscription-agreement.pdf` — five-page signable agreement (page 4 is the Purchaser execution page, page 5 the Company execution page) loaded by the Prisma seed.
- `packages/lib/constants/ai-acquisition-coin-template.ts` — the ten signing fields placed over the printed boxes.
- `packages/prisma/seed/ai-acquisition-coin-template.ts` — creates the template `Regulation S Subscription Agreement for the Cloud Computer AI Acquisition Coin Initial Coin Offering`.

## Offshore perpetual bond (earlier draft, kept for reference)

- `regulation-s-offshore-perpetual-bond-agreement.md` — editable agreement and Schedule A source.
- `../../assets/offshore-perpetual-bond-subscription-agreement.pdf` — six-page signable agreement (pages 5 and 6 are the Investor and Company execution pages) loaded by the Prisma seed.
- `offshore-marketing-package.docx` — the saved advertising, outreach and operations package, preserved unchanged.
- `packages/lib/constants/offshore-bond-template.ts` — the nine signing fields placed over the printed boxes.

## Legal review required

These materials are drafts, not legal advice and not approval to offer securities. The bracketed terms, governing law, venue, use-of-proceeds schedule and investor eligibility language must be completed and reviewed by qualified securities counsel before use. Several listed jurisdictions restrict public solicitation even where a private-placement exemption may exist.

## Sign an agreement online

1. Run the normal Documenso database seed. It creates the draft templates for the seeded administrator.
2. Open the template, replace the placeholder Purchaser (or Investor) and Company recipients with the real signers, and complete the agreement terms.
3. Send it. Documenso emails each recipient a private signing link; links expire under the standard recipient-expiration setting (three months by default — review it before sending). Turn on additional signer verification if required.
4. The Purchaser signs first (jurisdiction and address, wallet address, name, date, signature); the Company signatory then signs the Company execution page.
5. Use Documenso's completed document and audit certificate as the signing record.

The seed does not send email, create a public direct link or deploy Documenso. Email delivery needs the normal Documenso mail configuration.
