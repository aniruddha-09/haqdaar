import { age, answer, incomeUpTo, oneOf, type Rule } from "./engine";

export type Tone = "blue" | "pink" | "green" | "red" | "yellow";
export type Topic = "Money" | "Pension" | "Insurance" | "Health" | "Home" | "Study" | "Work";
export type Art =
  | "wheat" | "umbrella" | "shield" | "sunrise" | "cart" | "hammer" | "house" | "heart" | "cane" | "hands"
  | "chair" | "cradle" | "piggy" | "solar" | "cap" | "shop" | "flame" | "coins" | "book" | "star";

export type Scheme = {
  id: string;
  name: string;
  official: string;
  topic: Topic;
  tone: Tone;
  art: Art;
  /** The headline benefit, short enough for a label. */
  benefit: string;
  per: string;
  about: string;
  rules: Rule[];
  /** Conditions we do not ask about, so the person must check them. */
  also: string[];
  papers: string[];
  steps: string[];
  apply: { label: string; url: string };
  source: string;
  /** Shown when applications are not open all year. */
  timing?: string;
};

const AADHAAR = "Aadhaar card";
const BANK = "Bank passbook";
const MOBILE = "Mobile number linked to Aadhaar";
const INCOME = "Income certificate";
const CASTE = "Caste certificate";
const BPL = "BPL or ration card";
const PHOTO = "Passport-size photo";
const AGE = "Proof of age";

const bpl = answer("bpl", "yes", "Your family is below the poverty line (BPL)");

export const CHECKED_ON = "December 2026";

export const SCHEMES: Scheme[] = [
  {
    id: "pm-kisan", name: "PM-KISAN", official: "Pradhan Mantri Kisan Samman Nidhi",
    topic: "Money", tone: "green", art: "wheat", benefit: "₹6,000", per: "a year",
    about: "Cash support for farming families, paid straight to the bank in three parts of ₹2,000.",
    rules: [
      oneOf("work", ["farmer"], "You are a farmer"),
      answer("land", "yes", "Farmland is in your name"),
      answer("tax", "no", "No one in the family paid income tax last year"),
      answer("govjob", "no", "No government job in the family (Group D and multi-tasking staff are allowed)"),
    ],
    also: [
      "No one in the family gets a pension of ₹10,000 a month or more.",
      "No one in the family is a practising doctor, engineer, lawyer, accountant or architect.",
    ],
    papers: [AADHAAR, "Land records", BANK, MOBILE],
    steps: ["Open pmkisan.gov.in and choose New Farmer Registration.", "Enter your Aadhaar and mobile number.", "Add your land details and submit.", "Finish e-KYC, or no money will be sent."],
    apply: { label: "pmkisan.gov.in", url: "https://pmkisan.gov.in" },
    source: "https://pmkisan.gov.in/Documents/RevisedPM-KISANOperationalGuidelines(English).pdf",
  },
  {
    id: "jeevan-jyoti", name: "Jeevan Jyoti Bima", official: "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)",
    topic: "Insurance", tone: "blue", art: "umbrella", benefit: "₹2 lakh", per: "life cover for ₹436 a year",
    about: "Life insurance that pays your family ₹2 lakh if you die for any reason.",
    rules: [age(18, 50, "You are between 18 and 50")],
    also: ["You have your own bank or post office savings account.", "Cover runs from 1 June to 31 May and renews each year."],
    papers: [AADHAAR, BANK, "Nominee's details"],
    steps: ["Ask your bank or post office for the PMJJBY form, or look for it in your bank's app.", "Name the person who should get the money.", "Allow the yearly payment from your account.", "Keep ₹436 in the account every May."],
    apply: { label: "jansuraksha.gov.in", url: "https://www.jansuraksha.gov.in" },
    source: "https://www.financialservices.gov.in/pradhan-mantri-jeevan-jyoti-bima-yojana-pmjjby",
  },
  {
    id: "suraksha-bima", name: "Suraksha Bima", official: "Pradhan Mantri Suraksha Bima Yojana (PMSBY)",
    topic: "Insurance", tone: "red", art: "shield", benefit: "₹2 lakh", per: "accident cover for ₹20 a year",
    about: "Accident insurance: ₹2 lakh for death or full disability, and ₹1 lakh for partial disability.",
    rules: [age(18, 70, "You are between 18 and 70")],
    also: ["You have your own bank or post office savings account."],
    papers: [AADHAAR, BANK, "Nominee's details"],
    steps: ["Ask your bank or post office for the PMSBY form, or look for it in your bank's app.", "Name the person who should get the money.", "Allow the yearly ₹20 payment from your account."],
    apply: { label: "jansuraksha.gov.in", url: "https://www.jansuraksha.gov.in" },
    source: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/may/doc202558551501.pdf",
  },
  {
    id: "atal-pension", name: "Atal Pension", official: "Atal Pension Yojana (APY)",
    topic: "Pension", tone: "yellow", art: "sunrise", benefit: "₹5,000", per: "a month or less, after 60",
    about: "Save a little every month now and get a fixed pension after you turn 60.",
    rules: [age(18, 40, "You are between 18 and 40"), answer("tax", "no", "You do not pay income tax")],
    also: ["Only your own income tax counts here, not your family's.", "What you pay each month depends on your age and the pension you choose."],
    papers: [AADHAAR, BANK, MOBILE],
    steps: ["Ask your bank or post office for the Atal Pension form.", "Choose a monthly pension from ₹1,000 to ₹5,000.", "Allow automatic payments from your account.", "Keep paying until you turn 60."],
    apply: { label: "jansuraksha.gov.in", url: "https://www.jansuraksha.gov.in" },
    source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259251",
  },
  {
    id: "shram-yogi", name: "Shram Yogi Pension", official: "Pradhan Mantri Shram Yogi Maandhan (PM-SYM)",
    topic: "Pension", tone: "pink", art: "coins", benefit: "₹3,000", per: "a month after 60",
    about: "A pension for workers without PF. The government adds the same amount you save.",
    rules: [
      age(18, 40, "You are between 18 and 40"),
      oneOf("work", ["vendor", "artisan", "worker", "farmer", "business"], "You work for yourself or in the informal sector"),
      answer("pf", "no", "You have no PF, ESI or NPS"),
      answer("tax", "no", "You do not pay income tax"),
    ],
    also: ["You yourself earn ₹15,000 a month or less.", "Only your own income tax counts here, not your family's."],
    papers: [AADHAAR, BANK, MOBILE],
    steps: ["Go to your nearest Common Service Centre (CSC) with your papers.", "The operator works out your monthly amount from your age.", "Make the first payment and collect your pension card."],
    apply: { label: "maandhan.in", url: "https://maandhan.in" },
    source: "https://labour.gov.in/brief-pm-sym",
  },
  {
    id: "svanidhi", name: "PM SVANidhi", official: "PM Street Vendor's AtmaNirbhar Nidhi",
    topic: "Work", tone: "yellow", art: "cart", benefit: "₹15,000", per: "first loan, then up to ₹50,000",
    about: "Loans for street vendors with nothing to pledge. Repay on time and the next loan is bigger.",
    rules: [age(18, null, "You are 18 or older"), oneOf("work", ["vendor"], "You sell on the street or from a cart")],
    also: ["You have a vending certificate or ID, or a letter from your municipal body or Town Vending Committee.", "The scheme is for towns and cities, and is slowly growing to nearby areas."],
    papers: [AADHAAR, "Vending certificate or letter of recommendation", BANK, MOBILE],
    steps: ["Get your vending certificate or letter from the municipal office.", "Apply on the PM SVANidhi website or at a CSC.", "Choose your bank. It checks and sends the money.", "Repay on time to unlock the next loan."],
    apply: { label: "pmsvanidhi.mohua.gov.in", url: "https://pmsvanidhi.mohua.gov.in" },
    source: "https://www.pmindia.gov.in/en/news_updates/cabinet-approves-restructuring-extension-of-lending-period-beyond-31-12-2024-of-pm-street-vendors-atmanirbhar-nidhi-pm-svanidhi-scheme/",
  },
  {
    id: "vishwakarma", name: "PM Vishwakarma", official: "PM Vishwakarma Scheme",
    topic: "Work", tone: "red", art: "hammer", benefit: "₹15,000", per: "for tools, and loans at 5%",
    about: "Training, a toolkit grant and loans up to ₹3 lakh for people who work with their hands.",
    rules: [
      age(18, null, "You are 18 or older"),
      oneOf("work", ["artisan"], "You work in a traditional craft or trade"),
      answer("govjob", "no", "No one in the family has a government job"),
    ],
    also: [
      "Your trade is one of these 18: carpenter, boat maker, armourer, blacksmith, tool maker, locksmith, goldsmith, potter, sculptor or stone breaker, cobbler, mason, basket or mat or broom maker, doll and toy maker, barber, garland maker, washerman, tailor, fishing net maker.",
      "Only one person per family can join.",
      "You have no unpaid PMEGP, SVANidhi or Mudra loan.",
    ],
    papers: [AADHAAR, BANK, MOBILE, "Ration card"],
    steps: ["Go to a Common Service Centre (CSC) with your papers.", "The CSC registers you with your fingerprint.", "Your village or city body checks your application.", "Take the short training, then get the toolkit money and loan."],
    apply: { label: "pmvishwakarma.gov.in", url: "https://pmvishwakarma.gov.in" },
    source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310717",
  },
  {
    id: "pmegp", name: "PMEGP", official: "Prime Minister's Employment Generation Programme",
    topic: "Work", tone: "blue", art: "shop", benefit: "15–35%", per: "of your new business cost",
    about: "The government pays part of the cost of a new small business. A bank lends most of the rest.",
    rules: [age(18, null, "You are older than 18"), answer("startup", "yes", "You want to start a new business")],
    also: [
      "It is a brand new business. Existing ones do not count.",
      "You passed class 8, if the project costs over ₹10 lakh (making things) or ₹5 lakh (services).",
      "Women, SC, ST, OBC and some other groups get the higher rates.",
    ],
    papers: [AADHAAR, "PAN card", "Project report", "Education certificate", CASTE, PHOTO],
    steps: ["Write a short project report with your costs.", "Apply on the PMEGP website.", "The district office reviews it and sends it to a bank.", "Finish the training, then the loan and subsidy are released."],
    apply: { label: "pmegp.msme.gov.in", url: "https://pmegp.msme.gov.in" },
    source: "https://pmegp.msme.gov.in/",
  },
  {
    id: "vay-vandana", name: "Ayushman Vay Vandana", official: "Ayushman Bharat PM-JAY for ages 70 and above",
    topic: "Health", tone: "pink", art: "heart", benefit: "₹5 lakh", per: "of hospital care a year",
    about: "Free hospital treatment for everyone aged 70 or older. Income does not matter.",
    rules: [{
      text: "You or someone in your family is 70 or older",
      fields: ["age", "elder"],
      test: (p) => {
        if (p.age !== undefined && p.age >= 70) return "yes";
        if (p.elder === undefined) return "ask";
        return p.elder === "unsure" ? "check" : p.elder;
      },
    }],
    also: ["The age on the Aadhaar card is what counts.", "People already in CGHS, ECHS or CAPF must choose one or the other."],
    papers: ["Aadhaar card of the person aged 70+", MOBILE],
    steps: ["Open beneficiary.nha.gov.in or the Ayushman app.", "Choose the option for ages 70 and above.", "Finish Aadhaar e-KYC and add a photo.", "Download the card and show it at a listed hospital."],
    apply: { label: "beneficiary.nha.gov.in", url: "https://beneficiary.nha.gov.in" },
    source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2082288",
  },
  {
    id: "matru-vandana", name: "Matru Vandana", official: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    topic: "Health", tone: "yellow", art: "cradle", benefit: "₹5,000", per: "for your first baby",
    about: "Cash for mothers: ₹5,000 for the first child, and ₹6,000 for the second if she is a girl.",
    rules: [
      oneOf("gender", ["woman"], "You are a woman"),
      age(18, 55, "You are older than 18 years 7 months and under 55"),
      answer("baby", "yes", "You are pregnant or had a baby in the last 9 months"),
      {
        text: "Your family earns under ₹8 lakh a year, or you are SC, ST or BPL",
        fields: ["income", "caste", "bpl"],
        test: (p) => {
          if ((p.income !== undefined && p.income <= 8) || p.caste === "sc" || p.caste === "st" || p.bpl === "yes") return "yes";
          if (p.income === undefined || p.caste === undefined || p.bpl === undefined) return "ask";
          return p.bpl === "unsure" ? "check" : "no";
        },
      },
      {
        text: "You do not have a government job yourself",
        fields: ["govjob"],
        test: (p) => (p.govjob === undefined ? "ask" : p.govjob === "no" ? "yes" : "check"),
      },
    ],
    also: ["It is your first child, or your second child is a girl.", "Register within 270 days of the birth."],
    papers: [AADHAAR, "Mother and child protection (MCP) card", BANK, "One proof: income certificate, BPL card, e-Shram card or caste certificate"],
    steps: ["Go to your Anganwadi centre or health centre, or use the PMMVY website.", "Register the pregnancy and get your MCP card.", "Submit the form with your papers.", "Money comes in two parts for the first child, and in one for the second."],
    apply: { label: "pmmvy.wcd.gov.in", url: "https://pmmvy.wcd.gov.in" },
    source: "https://wcd.gov.in/offerings/pradhan-mantri-matru-vandana-yojana",
  },
  {
    id: "ujjwala", name: "Ujjwala", official: "Pradhan Mantri Ujjwala Yojana (PMUY)",
    topic: "Home", tone: "red", art: "flame", benefit: "Free", per: "gas connection, stove and first refill",
    about: "A first LPG connection for women from poor families, with no deposit to pay.",
    rules: [
      oneOf("gender", ["woman"], "You are a woman"),
      age(18, null, "You are 18 or older"),
      answer("lpg", "no", "There is no LPG connection at home"),
      {
        text: "Your family is poor under the scheme's rules",
        fields: ["income", "bpl"],
        test: (p) => {
          if (p.bpl === "yes") return "yes";
          if (p.income === undefined || p.bpl === undefined) return "ask";
          return p.income <= 2.5 ? "check" : "no";
        },
      },
    ],
    also: ["You will sign a declaration that your family meets the poverty conditions.", "New connections depend on the yearly number the government approves."],
    papers: [AADHAAR, "Ration card", BANK, "Signed deprivation declaration", PHOTO],
    steps: ["Apply at pmuy.gov.in or visit an Indane, Bharat Gas or HP Gas dealer.", "Fill in the KYC form and the declaration.", "The dealer checks your home.", "The connection, stove and first cylinder are installed."],
    apply: { label: "pmuy.gov.in", url: "https://www.pmuy.gov.in" },
    source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2169676",
  },
  {
    id: "awas-urban", name: "PM Awas (Urban)", official: "Pradhan Mantri Awas Yojana – Urban 2.0",
    topic: "Home", tone: "blue", art: "house", benefit: "₹2.5 lakh", per: "or less, towards a home",
    about: "Help to build, buy or rent a first home in a town or city. How much depends on your income and state.",
    rules: [
      age(18, null, "You are 18 or older"),
      oneOf("area", ["city"], "You live in a town or city"),
      incomeUpTo(9, "Your family earns ₹9 lakh a year or less"),
      answer("pucca", "no", "Your family owns no pucca house anywhere in India"),
    ],
    also: ["Direct building help is for families earning up to ₹3 lakh. Higher incomes can get a home-loan subsidy of up to ₹1.8 lakh.", "Villages have a separate scheme, PMAY-Gramin. Ask at your Gram Panchayat."],
    papers: ["Aadhaar cards of the whole family", INCOME, BANK, "Land papers, if building your own house"],
    steps: ["Open the PMAY-U 2.0 website and check your eligibility.", "Enter the details of everyone in the family.", "Upload your papers and submit.", "Your city body checks and approves it."],
    apply: { label: "pmaymis.gov.in", url: "https://pmaymis.gov.in" },
    source: "https://pmaymis.gov.in/PMAYMIS2_2024/Operational-Guidelines-of-PMAY-U-2.pdf",
  },
  {
    id: "surya-ghar", name: "PM Surya Ghar", official: "PM Surya Ghar: Muft Bijli Yojana",
    topic: "Home", tone: "yellow", art: "solar", benefit: "₹78,000", per: "or less, for rooftop solar",
    about: "A subsidy for solar panels on your own roof, to cut your electricity bill.",
    rules: [age(18, null, "You are 18 or older"), answer("roof", "yes", "You own a house with a roof and an electricity connection")],
    also: ["Your home has not had a solar subsidy before.", "You pay for the system first or take a loan. The subsidy comes after it is installed.", "The amount depends on size: ₹78,000 is for 3 kW and above."],
    papers: ["Latest electricity bill", AADHAAR, BANK, "Proof that you own the house"],
    steps: ["Register at pmsuryaghar.gov.in with your electricity consumer number.", "Wait for your electricity company to approve it.", "Choose a registered installer.", "After inspection, the subsidy comes to your bank."],
    apply: { label: "pmsuryaghar.gov.in", url: "https://pmsuryaghar.gov.in" },
    source: "https://solar.delhi.gov.in/page/central-subsidy",
  },
  {
    id: "sukanya", name: "Sukanya Samriddhi", official: "Sukanya Samriddhi Account Scheme",
    topic: "Money", tone: "pink", art: "piggy", benefit: "8.2%", per: "interest on savings for your daughter",
    about: "A high-interest savings account for a girl's education and marriage. Start with ₹250 a year.",
    rules: [answer("daughter", "yes", "You have a daughter under 10")],
    also: ["You are her parent or legal guardian.", "Two girls per family at most, with an exception for twins or triplets.", "You can put in up to ₹1.5 lakh a year. The interest rate is reviewed every three months."],
    papers: ["Daughter's birth certificate", "Parent's Aadhaar card", "Parent's PAN card", PHOTO],
    steps: ["Go to a post office or a bank that offers the account.", "Fill in the form and give your papers.", "Deposit at least ₹250.", "Add money every year for 15 years."],
    apply: { label: "indiapost.gov.in", url: "https://www.indiapost.gov.in" },
    source: "https://www.nsiindia.gov.in/writereaddata/SchemeRules/SukanyaSamriddhiAccountSchemeRule.pdf",
  },
  {
    id: "old-age-pension", name: "Old Age Pension", official: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
    topic: "Pension", tone: "green", art: "cane", benefit: "₹200–500", per: "a month, plus your state's share",
    about: "A monthly pension for older people from poor families. Most states add their own money on top.",
    rules: [age(60, null, "You are 60 or older"), bpl],
    also: ["The central share is ₹200 a month until 79, and ₹500 from 80."],
    papers: [AADHAAR, AGE, BPL, BANK, PHOTO],
    steps: ["Get the form from your Gram Panchayat, block office or municipal office.", "Attach your papers and submit it there.", "An officer checks your details.", "The pension comes to your bank or post office account."],
    apply: { label: "nsap.nic.in", url: "https://nsap.nic.in" },
    source: "https://www.myscheme.gov.in/schemes/nsap-ignoaps",
  },
  {
    id: "widow-pension", name: "Widow Pension", official: "Indira Gandhi National Widow Pension Scheme (IGNWPS)",
    topic: "Pension", tone: "blue", art: "hands", benefit: "₹300", per: "a month, plus your state's share",
    about: "A monthly pension for widows from poor families. Most states add their own money on top.",
    rules: [oneOf("gender", ["woman"], "You are a woman"), age(40, null, "You are 40 or older"), answer("widow", "yes", "You are a widow"), bpl],
    also: ["The central share rises to ₹500 a month from 80.", "Some states help widows under 40 too. Ask at your local office."],
    papers: [AADHAAR, "Husband's death certificate", AGE, BPL, BANK],
    steps: ["Get the form from your Gram Panchayat, block office or municipal office.", "Attach your papers and submit it there.", "An officer checks your details.", "The pension comes to your bank or post office account."],
    apply: { label: "nsap.nic.in", url: "https://nsap.nic.in" },
    source: "https://sjsa.maharashtra.gov.in/en/scheme/indira-gandhi-national-widow-pension-scheme/",
  },
  {
    id: "disability-pension", name: "Disability Pension", official: "Indira Gandhi National Disability Pension Scheme (IGNDPS)",
    topic: "Pension", tone: "red", art: "chair", benefit: "₹300", per: "a month, plus your state's share",
    about: "A monthly pension for people with a severe disability from poor families.",
    rules: [age(18, null, "You are 18 or older"), answer("disability", "yes", "You have a disability of 80% or more"), bpl],
    also: ["The central share rises to ₹500 a month from 80.", "Many states help people with a lower percentage too. Ask at your local office."],
    papers: [AADHAAR, "Disability certificate or UDID card", BPL, BANK, PHOTO],
    steps: ["Get your disability certificate or UDID card from the government hospital.", "Get the pension form from your local office.", "Attach your papers and submit it there.", "The pension comes to your bank or post office account."],
    apply: { label: "nsap.nic.in", url: "https://nsap.nic.in" },
    source: "https://rural.assam.gov.in/information-and-services/pensions",
  },
  {
    id: "merit-scholarship", name: "Merit Scholarship", official: "National Means-cum-Merit Scholarship Scheme (NMMSS)",
    topic: "Study", tone: "green", art: "star", benefit: "₹12,000", per: "a year, class 9 to 12",
    about: "Money to stay in school, for students who pass a test in class 8.",
    rules: [
      oneOf("work", ["student"], "You are a student"),
      oneOf("level", ["class8"], "You are in class 8, when the test is held"),
      incomeUpTo(3.5, "Your parents earn ₹3.5 lakh a year or less"),
    ],
    also: ["Your school is a government, government-aided or local body school.", "You need 55% in class 8 (50% for SC and ST), and must pass your state's test."],
    papers: [AADHAAR, INCOME, "Class 7 and 8 mark sheets", CASTE, BANK],
    steps: ["Ask your school when your state's test is held.", "Fill in the test form through the school.", "If selected, apply on the National Scholarship Portal.", "Renew it every year."],
    apply: { label: "scholarships.gov.in", url: "https://scholarships.gov.in" },
    source: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2330936",
    timing: "Scholarship forms for 2026-27 closed on 15 November 2026. Ask your school about the next test.",
  },
  {
    id: "sc-scholarship", name: "SC Scholarship", official: "Post Matric Scholarship for Scheduled Caste students",
    topic: "Study", tone: "blue", art: "book", benefit: "Fees paid", per: "plus a yearly allowance",
    about: "Pays course fees and an allowance for SC students studying after class 10.",
    rules: [
      oneOf("caste", ["sc"], "You belong to a Scheduled Caste"),
      oneOf("work", ["student"], "You are a student"),
      oneOf("level", ["class11", "college"], "You are studying after class 10"),
      incomeUpTo(2.5, "Your parents earn ₹2.5 lakh a year or less"),
    ],
    also: ["ST and OBC students have their own scholarships with different rules. Look on the same website."],
    papers: [AADHAAR, CASTE, INCOME, "Last mark sheet", "Fee receipt", BANK],
    steps: ["Check whether your state uses its own website or the National Scholarship Portal.", "Register and fill in the form.", "Upload your papers.", "Your college checks the form. Remind them if it is stuck."],
    apply: { label: "scholarships.gov.in", url: "https://scholarships.gov.in" },
    source: "https://oasis.wb.gov.in/web/pdf/Post%20Matric%20for%20SCs.pdf",
    timing: "Forms open once a year, and the dates differ by state.",
  },
  {
    id: "vidyalaxmi", name: "PM Vidyalaxmi", official: "PM Vidyalaxmi Scheme",
    topic: "Study", tone: "pink", art: "cap", benefit: "3% off", per: "interest on an education loan",
    about: "An education loan with nothing to pledge and no guarantor, with cheaper interest while you study.",
    rules: [
      oneOf("work", ["student"], "You are a student"),
      oneOf("level", ["college"], "You are in college, or have a college seat"),
      incomeUpTo(8, "Your family earns ₹8 lakh a year or less"),
    ],
    also: ["Your college is on the scheme's list of top institutions.", "You got in on merit, not through a management quota.", "You do not get another government scholarship or fee refund.", "The lower interest is for loans up to ₹10 lakh, and only 1 lakh students a year get it."],
    papers: [AADHAAR, "Admission letter", "Fee structure", "Mark sheets", INCOME, "PAN card"],
    steps: ["Check that your college is on the PM Vidyalaxmi list.", "Register on the website and fill in the loan form.", "Choose a bank.", "Once the loan is approved, apply for the interest benefit there."],
    apply: { label: "pmvidyalaxmi.co.in", url: "https://pmvidyalaxmi.co.in" },
    source: "https://education.gov.in/sites/upload_files/mhrd/files/document-reports/PM_Vidyalaxmi_Scheme_Guidelines.pdf",
  },
];

export const TOPICS: Topic[] = ["Money", "Pension", "Insurance", "Health", "Home", "Study", "Work"];

export const schemeById = (id: string) => SCHEMES.find((s) => s.id === id);
