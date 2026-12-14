# Offshore Regulation S package

Issuer-supplied offshore bond materials added to this Documenso fork.

- `regulation-s-offshore-perpetual-bond-agreement.md` — editable agreement and Schedule A source.
- `../../assets/offshore-perpetual-bond-subscription-agreement.pdf` — six-page signable agreement (pages 5 and 6 are the Investor and Company execution pages) loaded by the Prisma seed.
- `offshore-marketing-package.docx` — the saved advertising, outreach and operations package, preserved unchanged.
- `packages/lib/constants/offshore-bond-template.ts` — the nine signing fields placed over the printed boxes.

## Legal review required

These materials are drafts, not legal advice and not approval to offer securities. The bracketed commercial terms, issuer identity, governing law, venue, payment terms and investor eligibility language must be completed and reviewed by qualified securities counsel before use. Several listed jurisdictions restrict public solicitation even where a private-placement exemption may exist.

## Sign an agreement online

1. Run the normal Documenso database seed. It creates a draft template titled `DRAFT Regulation S Offshore Perpetual Bond and Subscription Agreement` for the seeded administrator.
2. Open the template, replace the placeholder Investor and Company recipients with the real signers, and complete the agreement terms.
3. Send it. Documenso emails each recipient a private signing link; links expire under the standard recipient-expiration setting (three months by default — review it before sending). Turn on additional signer verification if required.
4. The Investor signs first (country/address, name, date, signature); the Company signatory then signs page 6.
5. Use Documenso's completed document and audit certificate as the signing record.

The seed does not send email, create a public direct link or deploy Documenso. Email delivery needs the normal Documenso mail configuration.
