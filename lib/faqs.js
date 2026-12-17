/* Comprehensive Real Estate FAQ library for GoRealty Property Hub (/faq).
   Covers home buying, selling & listing, RERA & buyer rights, legal & registration,
   home loans, stamp duty / GST / taxes, NRI investment, and Vastu Shastra. */

export const FAQ_CATEGORIES = [
  {
    id: 'buying-a-home',
    title: 'Buying a Home',
    subtitle: 'Readiness checks, hidden costs, floor plans, site visits, and buying through GoRealty.',
    items: [
      {
        q: 'How can GoRealty help me buy a home?',
        a: 'GoRealty Property Hub provides end-to-end real estate advisory from initial shortlisting to handover. Our Nanakramguda advisory team evaluates your budget, preferred locality, and timeline, verifies TS RERA registrations and land titles, shortlists three high-fit options, arranges accompanied in-person or live video site visits, negotiates developer pricing, assists with bank home loans and registration, and supports you with snag checks, interiors, leasing, and resale after purchase.',
      },
      {
        q: 'Does GoRealty charge extra consultation or brokerage fees for primary new-launch bookings?',
        a: 'No. GoRealty does not charge homebuyers any extra consultation or advisory fee for primary developer bookings. You get direct developer pricing, side-by-side verified cost sheets, and full legal, RERA, and loan coordination at zero additional cost.',
      },
      {
        q: 'How do I know if I am financially ready to buy a home?',
        a: 'Before starting your search, check four essentials: (1) you have enough savings to cover the 15%–20% down payment plus stamp duty, registration, and interiors without draining emergency funds; (2) your monthly home-loan EMI comfortably stays within 35%–40% of net household income; (3) your CIBIL credit score is strong (ideally 750+) for competitive interest rates; and (4) your income tax returns, salary slips, and KYC documents are up to date.',
      },
      {
        q: 'What additional costs should I budget for beyond the base apartment price?',
        a: 'Beyond the base price per square foot, buyers should factor in floor-rise charges, East/corner/park Preferential Location Charges (PLC), car parking, clubhouse and infrastructure charges, corpus fund and advance maintenance, GST (5% on regular under-construction homes; 0% on OC-received ready homes), Telangana stamp duty and registration charges, legal and home-loan processing fees, and interior fit-outs. GoRealty shares an all-inclusive cost sheet before every booking.',
      },
      {
        q: 'Should I choose an under-construction project or a ready-to-move-in home?',
        a: 'Ready-to-move-in homes with an Occupancy Certificate (OC) let you inspect the finished flat, move in immediately, avoid rent-plus-EMI overlap, and save 5% GST. Under-construction RERA-registered projects in growth corridors like Kokapet and Neopolis typically offer lower entry pricing, construction-linked payment plans, wider floor and facing choices, and stronger appreciation by handover. GoRealty helps you compare both on total cost and possession certainty.',
      },
      {
        q: 'What is the difference between Carpet Area, Built-up Area, and Super Built-up Area?',
        a: 'Carpet Area is the net usable floor area inside your apartment walls (including internal partition walls) where you can actually lay a carpet, excluding exterior walls, balconies, and shafts. Built-up Area adds external walls and exclusive balconies to the carpet area. Super Built-up Area (saleable area) further adds a proportionate share of common areas such as lobbies, staircases, lift shafts, and clubhouses. Under RERA, builders must transparently disclose the exact Carpet Area.',
      },
      {
        q: 'What should I inspect during a property site visit?',
        a: 'During a site visit, verify the physical approach road width, surrounding neighborhood development, ventilation and natural sunlight orientation, tower density and elevator-to-flat ratio, construction quality and materials, water supply and power backup capacity, fire-safety systems, security access, and actual construction progress against the RERA timeline. A GoRealty advisor accompanies you on every visit to verify these details objectively.',
      },
      {
        q: 'How can I tell a good floor plan from a poor one?',
        a: 'A well-designed floor plan maximizes usable carpet efficiency (typically 68%–75%+ of saleable area), minimizes wasted dark corridors, provides cross-ventilation and corner daylight, separates private bedrooms from living/dining zones, avoids toilets opening directly into kitchens or dining spaces, and includes practical utility balconies and storage niches.',
      },
      {
        q: 'What extra checks are needed when buying a resale property?',
        a: 'For a resale apartment or villa, verify the complete chain of past Sale Deeds and link documents, obtain a fresh Encumbrance Certificate (EC) confirming zero pending mortgages or litigation, confirm the seller has cleared all housing-society maintenance, electricity, and municipal property tax dues, collect a Society No-Objection Certificate (NOC), and verify whether an existing bank loan must be foreclosed prior to transfer.',
      },
    ],
  },
  {
    id: 'selling-and-listing',
    title: 'Selling & Listing Property',
    subtitle: 'Listing with GoRealty, pricing, response timelines, documentation, and formalizing a sale.',
    items: [
      {
        q: 'How can GoRealty help me sell my property?',
        a: 'GoRealty helps homeowners and investors sell residential apartments and villas across Hyderabad by conducting a registry-backed Comparative Market Analysis (CMA) to set the right asking price, qualifying serious buyers, coordinating accompanied inspections, assisting with Society NOC and loan foreclosure paperwork, and managing Sale Deed execution through handover.',
      },
      {
        q: 'How soon will I receive a call after submitting an enquiry on GoRealty?',
        a: 'Enquiries submitted on GoRealty during advisory hours (9:00 AM – 10:00 PM IST) are typically answered within 10 to 15 minutes by a dedicated advisor. Submissions received outside these hours are prioritized first thing the next morning.',
      },
      {
        q: 'How do I determine the right selling price for my flat or villa?',
        a: 'Start by reviewing recent registered sale transactions in your society and neighboring towers—not just online asking prices. Factor in floor height, view, facing, car parking bays, interior upgrades, and building maintenance quality. Pricing competitively against recent comparables attracts qualified buyers faster while protecting your negotiation margin.',
      },
      {
        q: 'When is the sale of a residential property legally formalized in India?',
        a: 'A residential property sale is legally formalized only when three conditions are fulfilled: (1) the seller receives the full agreed sale consideration, (2) the Sale Deed is duly stamped and registered at the jurisdictional Sub-Registrar Office (SRO), and (3) actual physical possession along with original title documents is handed over to the buyer.',
      },
      {
        q: 'Is it mandatory to register property sale documents, and where is it done?',
        a: 'Yes. Under Section 17 of the Registration Act, 1908, registration of a Sale Deed for immovable property valued above ₹100 is legally mandatory. Registration is completed at the jurisdictional Sub-Registrar Office (SRO) covering the district where the property is located, with both buyer, seller (or their registered Power of Attorney holders), and two witnesses present.',
      },
      {
        q: 'Are PAN card and Form 60 mandatory during a property sale?',
        a: 'Yes. Under Income Tax Act rules, quoting PAN card details of both buyer and seller is mandatory for property transactions exceeding ₹10 Lakh. If either party does not possess a PAN card (or qualifies under specific non-resident exemptions), submitting a duly completed Form 60 declaration is required at the time of registration.',
      },
      {
        q: 'Can I sell a property that still has an active home loan?',
        a: 'Yes. First obtain a List of Documents (LOD) and an Outstanding Loan Foreclosure Letter from your lender. The buyer’s down payment or their bank’s disbursement is paid directly to your lender to close the loan, after which the bank issues a Loan Closure Certificate and releases the original Sale Deed for handover to the buyer or their bank.',
      },
      {
        q: 'What clearances should a seller arrange before closing a resale deal?',
        a: 'Before registration, arrange a No-Objection Certificate (NOC) from the Resident Welfare Association or housing society, latest paid property tax and utility receipts, original title deeds and link documents, Occupancy Certificate copy, and—for ancestral properties—clear succession or legal heir documentation.',
      },
      {
        q: 'How can channel partners or property associates collaborate with GoRealty?',
        a: 'Verified real estate associates and channel partners can connect with GoRealty via our enquiry desk to collaborate on curated West Hyderabad inventory and buyer mandates without paying any extra listing charges. Our team works strictly on RERA-registered projects with transparent documentation.',
      },
    ],
  },
  {
    id: 'rera-and-buyer-rights',
    title: 'RERA & Buyer Rights',
    subtitle: 'TS RERA protections, Section 19 rights, escrow safeguards, and delay remedies.',
    items: [
      {
        q: 'What is RERA and why should I buy only RERA-registered projects?',
        a: 'The Real Estate (Regulation and Development) Act, 2016 (RERA)—implemented in Telangana as TG RERA / TS RERA—protects homebuyers by enforcing mandatory project registration, verified land titles, standardized Carpet Area sales, strict quarterly construction disclosures, and statutory penalties for possession delays. GoRealty recommends only RERA-registered projects.',
      },
      {
        q: 'What are the primary rights of a homebuyer under Section 19 of RERA?',
        a: 'Under Section 19 of RERA, every homebuyer has the statutory right to: (1) obtain complete sanctioned plans, layout plans, and specifications; (2) know the stage-wise schedule of completion including water, sanitation, and electricity; (3) claim timely possession of the apartment and common areas; (4) claim a full refund with prescribed interest or monthly delay interest if the builder defaults; and (5) receive all necessary title and occupancy documents after possession.',
      },
      {
        q: 'What are a homebuyer’s key duties under Section 19 of RERA?',
        a: 'Homebuyers are equally required to make timely construction-linked payments as per the registered Agreement for Sale, pay applicable municipal taxes, maintenance, and utility charges, participate in forming the Residents Welfare Association (RWA), and take physical possession within two months of the Occupancy Certificate being issued.',
      },
      {
        q: 'How does RERA’s 70% escrow account rule protect my money?',
        a: 'RERA mandates that developers deposit 70% of all funds collected from homebuyers into a dedicated project-specific escrow bank account. Withdrawals are permitted strictly in proportion to actual certified construction and land cost progress—verified by an architect, engineer, and chartered accountant—preventing fund diversion to other projects.',
      },
      {
        q: 'What recourse do I have if a developer delays project possession?',
        a: 'If a developer fails to deliver possession by the date stated in the registered Agreement for Sale, the buyer may either withdraw from the project and demand a full refund with statutory interest and compensation, or stay in the project and claim prescribed monthly interest for every month of delay until possession is handed over.',
      },
      {
        q: 'Does RERA cover structural defects after I take possession?',
        a: 'Yes. Under Section 14(3) of RERA, developers are legally responsible for rectifying any structural defect, workmanship flaw, or service deficiency brought to their notice within 5 years from the date of handing over possession—at zero extra cost to the buyer, within 30 days of notification.',
      },
      {
        q: 'How can I verify a project’s RERA registration number in Hyderabad?',
        a: 'Visit the official Telangana RERA portal (rera.telangana.gov.in) and search by project name, developer name, or the P024... registration number to inspect sanctioned plans, land litigation declarations, quarterly progress reports, and revised completion dates. GoRealty also includes verified TS RERA numbers on our project pages and comparison decks.',
      },
    ],
  },
  {
    id: 'legal-and-registration',
    title: 'Legal, Registration & Documents',
    subtitle: 'Title checks, Occupancy Certificate, Agreement of Sale, Sale Deed, and mutation.',
    items: [
      {
        q: 'What is an Occupancy Certificate (OC) and why is it critical?',
        a: 'An Occupancy Certificate (OC) is issued by the local municipal authority (such as GHMC or HMDA in Hyderabad) confirming that the completed building strictly adheres to sanctioned plans, structural safety standards, and fire clearances. Moving into a building without an OC risks utility disconnection, legal penalties, and difficulty securing bank loans or reselling later.',
      },
      {
        q: 'What is the difference between a Completion Certificate (CC) and an Occupancy Certificate (OC)?',
        a: 'A Completion Certificate (CC) certifies that construction has been finished according to approved architectural plans and local building bylaws. An Occupancy Certificate (OC) goes one step further—confirming the building is fit, safe, and equipped with civic connections (water, sewerage, power, fire NOC) for residents to legally occupy.',
      },
      {
        q: 'What is the difference between an Agreement of Sale and a Sale Deed?',
        a: 'An Agreement of Sale (or Builder-Buyer Agreement) is a legally binding contract detailing the agreed price, carpet area, specifications, payment schedule, and possession date prior to final transfer. A Sale Deed (Conveyance Deed) is the final registered instrument executed upon full payment that legally transfers absolute ownership title from the seller to the buyer.',
      },
      {
        q: 'What is an Encumbrance Certificate (EC) and how many years should I check?',
        a: 'An Encumbrance Certificate (EC) is an official extract from the Sub-Registrar Office showing all registered transactions, mortgages, leases, or legal charges on a property. Buyers should verify a Nil-Encumbrance Certificate covering at least the preceding 13 to 30 years to confirm a clear, marketable title.',
      },
      {
        q: 'What is Property Mutation and is it mandatory after registration?',
        a: 'Property Mutation is the process of updating ownership records in the local municipal corporation (GHMC/Municipality) or revenue department after Sale Deed registration. While registration establishes legal ownership, mutation ensures property tax assessments are updated in your name and prevents disputes when applying for loans or selling the property later.',
      },
      {
        q: 'What key approvals should I verify before buying an apartment in Hyderabad?',
        a: 'Verify six essential approvals: (1) HMDA or GHMC layout and building plan sanction; (2) TS RERA registration certificate; (3) Clear link documents and Land Conversion (NALA) approval; (4) Airport Authority (AAI) height clearance and Fire Department NOC for high-rises; (5) Environment clearance (for larger developments); and (6) Bank APF (Approved Project Financial) numbers from Tier-1 banks.',
      },
      {
        q: 'What precautions apply when buying an ancestral or jointly owned property?',
        a: 'Ensure every co-owner and legal heir signs the Sale Deed (or provides a registered Relinquishment Deed / Power of Attorney), verify the Family Member / Legal Heir Certificate and probate of any Will, and publish a public title notice through a real estate lawyer to rule out undisclosed claims.',
      },
    ],
  },
  {
    id: 'home-loans',
    title: 'Home Loans & Financing',
    subtitle: 'Loan types, eligibility, CIBIL score, EMIs, co-applicants, and balance transfers.',
    items: [
      {
        q: 'What types of home loans are available in India?',
        a: 'Indian banks and housing finance companies offer several specialized loans: Home Purchase Loans (for ready or under-construction flats/villas), Home Construction Loans (for building on your own plot), Land / Plot Purchase Loans, Home Improvement and Extension Loans, Home Loan Balance Transfers (to switch to a lower interest rate), Top-Up Loans, and dedicated NRI Home Loans.',
      },
      {
        q: 'What are the standard eligibility criteria for a home loan?',
        a: 'Lenders evaluate residency status (Indian resident or NRI/OCI), age (typically 21–24 years minimum up to 60–65 years at loan maturity), employment stability (minimum 2 years for salaried or 3 years of profitable ITRs for self-employed), net monthly income, existing EMI obligations, CIBIL credit history, and legal/technical clearance of the chosen property.',
      },
      {
        q: 'What is an EMI and how does principal vs. interest work over time?',
        a: 'An Equated Monthly Installment (EMI) is the fixed monthly repayment comprising both principal and interest. During the initial years of a long-tenure loan, a larger share of each EMI services interest; as the balance reduces, the principal share steadily grows. Making occasional lump-sum prepayments early in the tenure significantly reduces total interest outgo.',
      },
      {
        q: 'How does my CIBIL score affect my home loan approval and interest rate?',
        a: 'A CIBIL score of 750 or higher signals strong repayment discipline and typically unlocks the lowest interest-rate slabs, faster sanctions, and higher loan-to-value (LTV) eligibility. Scores below 700 may attract higher risk-spread interest rates or require a financially stronger co-applicant.',
      },
      {
        q: 'Should I choose a floating or fixed home loan interest rate?',
        a: 'Floating rates—linked to an external benchmark such as the RBI Repo Rate (RLLR/EBLR)—are generally 1%–2% lower than fixed rates and carry zero prepayment or foreclosure penalties for individual borrowers under RBI guidelines. Fixed rates offer predictable EMIs for a set period but usually cost more and may attract prepayment fees.',
      },
      {
        q: 'Who can be a co-applicant on a home loan, and must a co-applicant be a co-owner?',
        a: 'Spouses, parents, and earning adult children are commonly accepted as co-applicants to boost combined loan eligibility. While banks generally mandate all co-owners of the property to be co-applicants on the loan, a co-applicant does not necessarily have to be a co-owner unless they wish to claim individual income tax deductions on the loan.',
      },
      {
        q: 'Can I transfer my existing home loan to another bank for a lower rate?',
        a: 'Yes. A Home Loan Balance Transfer lets you shift your outstanding principal to a lender offering a lower interest rate or better service terms. It is most rewarding in the first half of your loan tenure when the interest component is highest—provided the net interest savings clearly outweigh processing and MODT/memorandum charges.',
      },
      {
        q: 'Does GoRealty assist with home loan pre-approval and bank sanctions?',
        a: 'Yes. GoRealty coordinates directly with leading public and private banks (including SBI, HDFC, ICICI, Axis, and Kotak) on your behalf—comparing live interest spreads, processing fees, and APF-approved project status so your pre-approval and disbursement stay smooth and on schedule.',
      },
    ],
  },
  {
    id: 'taxes-gst-stamp-duty',
    title: 'Stamp Duty, GST & Taxes',
    subtitle: 'Stamp duty, registration fees, GST rates, 1% TDS, Capital Gains exemptions, and tax benefits.',
    items: [
      {
        q: 'Who pays Stamp Duty and Registration charges, and what are typical rates?',
        a: 'Stamp duty and registration fees are legally payable by the buyer (unless explicitly agreed otherwise in writing). Across Indian states, stamp duty typically ranges between 4% and 10% of the agreement or government market value (whichever is higher), plus registration fees. In Telangana, combined stamp duty, transfer duty, and registration charges total 7.5% of the property value (4% stamp duty + 1.5% transfer duty + 0.5% registration + 1.5% mutation/surcharge as applicable—GoRealty shares exact SRO worksheets before closing).',
      },
      {
        q: 'Do women homebuyers receive stamp duty concessions?',
        a: 'Several Indian states (such as Delhi, Maharashtra, Haryana, Uttar Pradesh, and Punjab) offer a 1%–2% stamp duty rebate when a property is registered solely or jointly in a woman’s name. In Telangana, stamp duty rates are currently uniform across genders, though joint ownership with a spouse still allows both co-owners to claim separate income tax deductions under Sections 80C and 24(b).',
      },
      {
        q: 'When is GST applicable on buying a flat, and what are the rates?',
        a: 'GST applies only to under-construction properties. Once a building receives its Occupancy Certificate (OC) before purchase, no GST is charged (0%). For under-construction residential homes, GST is 1% (without Input Tax Credit) for qualifying affordable housing (up to ₹45 Lakh and specified carpet area limits) and 5% (without Input Tax Credit) for regular and luxury housing.',
      },
      {
        q: 'What is the 1% TDS rule under Section 194-IA when buying property?',
        a: 'When buying immovable property (other than agricultural land) valued at ₹50 Lakh or more from a resident Indian seller, the buyer must deduct 1% TDS on the sale consideration (or stamp duty value, whichever is higher) and deposit it with the government using Form 26QB within 30 days from the end of the month of deduction, then issue Form 16B to the seller.',
      },
      {
        q: 'How can I save Capital Gains Tax when selling a residential property?',
        a: 'Profits from selling a property held for more than 24 months qualify as Long-Term Capital Gains (LTCG). Under Section 54 of the Income Tax Act, individuals can claim exemption by reinvesting the capital gain into purchasing another residential house in India within 1 year before or 2 years after the sale (or constructing one within 3 years). Alternatively, up to ₹50 Lakh can be invested in specified capital-gain bonds under Section 54EC within 6 months, or under Section 54F when reinvesting proceeds from non-residential long-term assets.',
      },
      {
        q: 'What income tax deductions can homebuyers claim on a home loan?',
        a: 'Under the Old Tax Regime, borrowers who are both co-owners and co-borrowers can claim up to ₹1.5 Lakh per year on principal repayment (plus stamp duty/registration in the year of purchase) under Section 80C, and up to ₹2 Lakh per year on home loan interest for a self-occupied property under Section 24(b). For let-out properties, interest deductions follow prevailing Income Tax rules. Always confirm calculations with your Chartered Accountant.',
      },
    ],
  },
  {
    id: 'nri-investment',
    title: 'NRI Real Estate Investment',
    subtitle: 'FEMA rules, NRE/NRO accounts, NRI home loans, Power of Attorney, and GoRealty NRI desks.',
    items: [
      {
        q: 'Can NRIs, PIOs, and OCIs buy residential or commercial property in India?',
        a: 'Yes. Under FEMA (Foreign Exchange Management Act) general permissions, Non-Resident Indians (NRIs), Persons of Indian Origin (PIOs), and Overseas Citizens of India (OCIs) can purchase any number of residential or commercial properties in India without prior RBI approval. However, NRIs cannot purchase agricultural land, plantation property, or farmhouses unless inherited or specifically permitted by the RBI.',
      },
      {
        q: 'Which bank accounts can NRIs use to fund property purchases in India?',
        a: 'Under FEMA regulations, all property purchase payments and home loan EMIs by NRIs must be routed strictly through normal banking channels via NRE (Non-Resident External), NRO (Non-Resident Ordinary), or FCNR (Foreign Currency Non-Resident) accounts maintained in India—or through inward foreign remittance directly to the developer/seller. Payments via traveler’s cheques or foreign currency cash are prohibited.',
      },
      {
        q: 'Can NRIs apply for a home loan in India?',
        a: 'Yes. Major Indian banks offer dedicated NRI Home Loans covering up to 75%–80% of the property value, typically with tenures up to 15–20 years. Required documents generally include a valid passport and visa/OCI card, overseas employment contract and salary slips, overseas and NRE/NRO bank statements, credit report, and a registered Power of Attorney (PoA) if someone in India signs locally.',
      },
      {
        q: 'How does Power of Attorney (PoA) help NRIs buy or register property remotely?',
        a: 'If you cannot travel to India for booking, loan execution, or SRO registration, you can execute a Specific Power of Attorney authorizing a trusted relative or representative in India. The PoA is drafted on plain paper abroad, notarized and attested by the Indian Embassy/Consulate in your country of residence, and adjudicated in India within 3 months of receipt.',
      },
      {
        q: 'What TDS and repatriation rules apply when an NRI sells property in India?',
        a: 'When buying property from an NRI seller, the buyer must deduct TDS under Section 195 (higher than the 1% resident rate, depending on holding period and applicable surcharge/cess) unless the NRI obtains a Lower/Nil TDS Deduction Certificate from the Income Tax Officer. Sale proceeds of up to two residential properties (and up to USD 1 million per financial year from an NRO account) can be repatriated abroad after tax compliance and Form 15CA/15CB certification.',
      },
      {
        q: 'How does GoRealty support NRIs buying property in Hyderabad?',
        a: 'With dedicated NRI desks in Dubai and Cumming, GA (USA) alongside our Nanakramguda head office, GoRealty assigns one accountable advisor in your time zone. We conduct live video tours of sites, views, and model flats, complete RERA and title checks, coordinate NRI home loans and PoA SRO registration, inspect snags prior to handover, and manage interiors, tenant placement, and future resale.',
      },
    ],
  },
  {
    id: 'vastu-shastra',
    title: 'Vastu Shastra & Home Planning',
    subtitle: 'Orientation, plot shapes, key room directions, resale impact, and practical Vastu.',
    items: [
      {
        q: 'How does Vastu orientation relate to a home’s comfort and livability?',
        a: 'Traditional Vastu Shastra principles align closely with Indian solar geometry and prevailing wind patterns—favoring morning eastern light in living spaces, natural cross-ventilation from the northeast, and heat-buffered southwest zones for master bedrooms. Beyond cultural harmony, these layouts often create brighter, cooler, and more comfortable apartments.',
      },
      {
        q: 'Which plot shapes are considered ideal under Vastu Shastra?',
        a: 'Regular geometric shapes—specifically squares and balanced rectangles (ideally with a length-to-breadth ratio not exceeding 1:2)—are considered most auspicious and architecturally efficient. Irregular shapes such as triangular, L-shaped, circular, or plots with missing northeast corners are generally avoided in Vastu planning.',
      },
      {
        q: 'What are the preferred Vastu directions for the entrance, kitchen, and master bedroom?',
        a: 'In Vastu-compliant homes, the main entrance is commonly preferred in the North, East, or Northeast; the kitchen is ideally placed in the Southeast (Agni corner) or alternatively the Northwest; the master bedroom is recommended in the Southwest for stability; and puja or quiet study spaces are favored in the Northeast.',
      },
      {
        q: 'Does a buyer’s date of birth or astrology determine Vastu property selection?',
        a: 'Classical Vastu Shastra primarily evaluates the spatial geometry, sun path, airflow, and directional balance of the structure itself rather than an individual’s horoscope. While some families consult an astrologer for personal auspiciousness or facing preference, architectural soundness, natural light, and clear legal title remain the primary foundation.',
      },
      {
        q: 'Does Vastu compliance affect a home’s resale value in Hyderabad?',
        a: 'Yes, practically speaking. In Hyderabad’s residential market—especially across Kokapet, Neopolis, Financial District, and Gachibowli—East- and North-facing Vastu-compliant apartments and villas consistently enjoy broader buyer demand and faster resale liquidity. GoRealty flags exact unit facing and Vastu layout details upfront when shortlisting options.',
      },
    ],
  },
];

export const ALL_FAQS = FAQ_CATEGORIES.flatMap(cat =>
  cat.items.map((item, idx) => ({
    ...item,
    id: `${cat.id}-${idx + 1}`,
    categoryId: cat.id,
    categoryTitle: cat.title,
  }))
);
