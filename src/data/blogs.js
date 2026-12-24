export const blogs = [
  {
    id: 14,
    slug: 'ppf-account-for-minor',
    datePublished: '2026-11-30T10:00:00+05:30',
    title: "PPF for your child: how a minor's account works, and how it compares with mutual funds",
    seoTitle: 'PPF account for a minor: rules, limits and vs mutual funds | Nuberry',
    subtitle: "Who can open one, the ₹1.5 lakh limit you share with your own PPF, when the money can come out, what changes at 18, and where a mutual fund fits instead. Checked against the PPF Scheme, 2019 and the October to December 2026 rate.",
    topic: 'Comparison',
    readingTime: '9 min',
    metaDescription: "PPF for a minor explained: who can open it, the shared ₹1.5 lakh limit, loans and withdrawals, the 2024 rule on irregular accounts, and how it compares with mutual funds.",
    waitlist: {
      title: 'Doing the mutual fund half in their name?',
      text: "Nuberry opens a minor folio in your child's name and runs the SIP for you, and gives your child a view of it they can follow as they grow up. Join the waitlist and we'll tell you the day it opens.",
    },
    body: [
      { type: 'paragraph', text: "A PPF account in your child's name is one of the safest places to keep money for them. The government sets the rate, the balance can't fall, and the interest is tax-free. The catch is the rules around it: a deposit limit you share with your own PPF, a 15-year clock that rarely lines up with your child's 18th birthday, and limits on when the money can come out." },
      { type: 'paragraph', text: "This page covers those rules as they stand today, and where a mutual fund in your child's name does a different job. A disclosure first: Nuberry distributes mutual funds and earns a commission from fund houses on them. We don't offer PPF and earn nothing on it." },
      {
        type: 'key_facts', title: 'Key facts',
        items: [
          '**Rate:** 7.1% a year for October to December 2026. It has been 7.1% since April 2020 ([National Savings Institute](https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=178)), and the government can change it every quarter.',
          '**Who opens it:** a parent or legal guardian, on behalf of a child of any age under 18. Only one PPF account per child, whichever guardian opens it.',
          "**Deposits:** ₹500 to ₹1.5 lakh a financial year, in multiples of ₹50. The ₹1.5 lakh counts your own PPF and the account you opened for your child together.",
          '**Lock-in:** the account matures 15 years after the end of the financial year you open it in. Loans are possible from the 3rd to the 6th year, partial withdrawals from the 7th.',
          '**At 18:** your child applies to change the account from minor to major and runs it from then on. The account carries on to maturity.',
          '**Tax:** interest and maturity are tax-free. Your deposits count for the Section 123 deduction (earlier 80C), in the old tax regime only.',
        ],
      },

      { type: 'heading', text: 'Who can open a PPF account for a child?' },
      { type: 'paragraph', text: "A parent, or a legal guardian, can open one on the child's behalf at a post office or an authorised bank. The child can be any age under 18. The guardian runs the account until the child turns 18." },
      { type: 'paragraph', text: "The PPF Scheme, 2019 allows **only one account per child**, opened by any one guardian. Joint accounts are not allowed. That rule matters more than it used to: since October 2024, a second account for the same child, for example one opened by each parent, is treated as irregular and earns far less (more on that below)." },
      { type: 'subheading', text: 'Is there an age limit?' },
      { type: 'paragraph', text: "No minimum age. The scheme lets a guardian open one account on behalf of each minor and sets no lower age, so you can open one for a newborn, with the birth certificate as proof of age. There is no upper age limit for opening a PPF account either. When your child turns 18, the same account becomes theirs; they don't open a new one." },
      { type: 'subheading', text: 'What you usually need' },
      { type: 'bullet_list', items: [
        "The account opening form (Form 1) and the first deposit of at least ₹500.",
        "Your child's proof of age, usually a birth certificate, and their Aadhaar if they have one.",
        "Your own KYC (PAN and Aadhaar) and photographs, as the guardian.",
        'A nominee. Banks and post offices may ask for slightly different papers, so check with the one you use.',
      ]},

      { type: 'heading', text: 'How much can you put in?' },
      { type: 'paragraph', text: "Between ₹500 and ₹1.5 lakh in a financial year. The ₹1.5 lakh is not per account. The scheme says the limit for an individual **includes** their own PPF and the account they opened on behalf of a minor. So if you already put ₹1.5 lakh a year into your own PPF, you can't add more for your child through an account you opened." },
      { type: 'paragraph', text: "In a two-parent family, this is why it often helps for the parent who uses less of their own PPF limit to be the guardian on the child's account. Miss the ₹500 minimum in a year and the account becomes discontinued: no loans or withdrawals until you revive it, by paying a ₹50 fee along with ₹500 for each year missed." },
      { type: 'paragraph', text: "Interest is worked out each month on the lowest balance between the 5th and the end of the month, and added once a year in March. So deposits made by the 5th earn interest for that month. A single yearly deposit made by 5 April earns the most." },

      { type: 'heading', text: 'When can the money come out?' },
      { type: 'paragraph', text: "PPF is built to stay put. Here is what the scheme allows, counted from the end of the financial year in which the account was opened." },
      { type: 'steps', items: [
        { title: 'Years 3 to 6: a loan', text: 'Up to 25% of the balance at the end of the second year before the one you apply in, one loan at a time. Repay it within 36 months and the interest is 1% a year; after that it is 6%. On a child\'s account, the guardian applies with a certificate that the money is for the child\'s use and welfare.' },
        { title: 'From year 7: one partial withdrawal a year', text: 'Up to 50% of the balance at the end of the fourth year before, or of the previous year, whichever is lower, once any loan is repaid. On a child\'s account, the guardian applies with the same certificate.' },
        { title: 'After 5 years: early closure, for set reasons only', text: "For the treatment of a life-threatening illness of the account holder or close family, for the account holder's higher education, or on a change of residency. The guardian can apply on a child's behalf. The account then earns 1% less interest than was credited, from the day it was opened (or, for an extended account, from the start of the current five-year block)." },
        { title: 'At 15 years: maturity', text: 'The whole balance can be taken out. Or the account can be kept going in blocks of five years: with fresh deposits only if you apply to extend within a year of maturity, or without deposits, earning interest, with one withdrawal a year.' },
      ]},

      { type: 'heading', text: "Will it mature when your child turns 18?" },
      { type: 'paragraph', text: "Usually not, and this catches many parents out. The account matures after 15 full financial years from the end of the year you open it in. Open it in, say, November 2026, and it matures on 1 April 2042, whatever your child's age." },
      { type: 'bullet_list', items: [
        '**Opened in the first two years of life:** it usually matures while your child is still a minor, around 16 or 17. You can then close it as guardian or extend it in five-year blocks.',
        '**Opened around age 2 or 3:** maturity lands close to the 18th birthday.',
        '**Opened later:** maturity comes after 18, and from 18 your child decides what happens to it.',
      ]},
      { type: 'callout', title: 'An example', text: "Meera puts ₹1.5 lakh a year into her own PPF. Her husband Arjun puts in ₹50,000. Their daughter was born in October 2025. If Arjun opens her PPF in November 2026, he can put up to ₹1 lakh a year into it; Meera can't add anything, because her limit is full. That account matures on 1 April 2042, when their daughter is about 16 and a half. If Arjun waits and opens it in April 2028, when she is two and a half, it matures on 1 April 2044, a few months after she turns 18." },
      { type: 'paragraph', text: "If the money is meant for college at 18, check the maturity date before you open the account, not after. If it matures a little late, partial withdrawals from the 7th year and early closure for higher education are the routes in, both with the limits above." },

      { type: 'heading', text: 'What changes when your child turns 18?' },
      { type: 'paragraph', text: "The account stays the same account. The account opening form says it is run by the guardian until the child attains majority, and by the child after that. In practice, your child applies to the bank or post office to change its status from minor to major, with their own KYC and signature. Deposits they make after that count against their own ₹1.5 lakh limit. The 15-year clock does not restart for a regular account." },
      { type: 'paragraph', text: "A mutual fund folio in their name goes through a similar change, with a few extra steps: SIPs stop at 18 and the folio is frozen until the change is done. More on that in [The day your child turns 18](/blog/the-day-your-child-turns-18/)." },

      { type: 'heading', text: "How is a child's PPF taxed?" },
      { type: 'paragraph', text: "The interest and the maturity amount are tax-free. That also means clubbing, which adds income from investments in a child's name to a parent's income until 18, has nothing to tax here. Gains on a mutual fund in your child's name are clubbed, as our [guide to clubbing](/blog/tax-on-investments-in-childs-name-clubbing/) explains." },
      { type: 'paragraph', text: "Your deposits into your child's PPF count towards the Section 123 deduction of the Income-tax Act, 2025 (the old 80C), within the same ₹1.5 lakh. That deduction exists only in the old regime. The new regime, now the default, has none. Tax rules change. Confirm how they apply to you with a tax professional before acting." },

      { type: 'heading', text: 'What could ₹5,000 a month add up to?' },
      { type: 'paragraph', text: "Say you put in ₹60,000 a year, by 5 April each year, for 15 years: ₹9 lakh in all. At 7.1% throughout, the account would hold about ₹16.3 lakh at the end, all tax-free. If the rate drifts down to 6.5%, it would be about ₹15.5 lakh." },
      { type: 'assume', title: 'How these are worked out', text: "One deposit at the start of each financial year, interest added yearly at a constant rate, nothing taken out. The real rate is reset every quarter and applies to the whole balance, so the actual figure will differ. PPF has paid 8.7% (2015-16), 7.9% (2019) and 7.1% (since April 2020). These are assumptions, not promises." },

      { type: 'heading', text: 'PPF vs a mutual fund in your child\'s name' },
      { type: 'paragraph', text: 'The two do different jobs. The table shows where each stands on the things that decide it.' },
      { type: 'table', text: true, headers: ['', "PPF in your child's name", "Equity mutual fund in their name"], rows: [
        ['Return', '7.1% a year (Oct to Dec 2026), reset every quarter', 'Market-linked. No fixed rate, and can be negative'],
        ['Can it fall in value?', 'No', 'Yes'],
        ['How much', '₹500 to ₹1.5 lakh a year, shared with your own PPF', 'Usually from ₹100 to ₹500 a month, no maximum'],
        ['Money out', 'Loan in years 3 to 6, partial withdrawal from year 7, closure early only for set reasons', 'Any time (ELSS: after 3 years)'],
        ['When it ends', '15 years after the year of opening, then extend or close', 'No end date'],
        ['Deduction on deposits', 'Within ₹1.5 lakh under Section 123, old regime only', 'None (except ELSS, old regime)'],
        ['Tax on the return', 'None', "Capital gains tax. Clubbed with a parent's income until 18"],
        ['At 18', 'Child changes it to major and runs it', 'Child changes the folio from minor to major'],
      ], caption: 'Sources: Public Provident Fund Scheme, 2019; National Savings Institute PPF rate history.' },
      { type: 'paragraph', text: "Over long stretches the history has favoured equity, but not by a fixed margin. In our [18-year SIP study](/blog/sip-from-birth-to-18-what-the-data-shows/), a Nifty 50 SIP ended ahead of PPF after costs and tax in all 113 start months since July 1999. In the unluckiest one it finished only about ₹20,000 ahead on ₹2.16 lakh put in. After inflation, the median equity result bought 1.76 times what went in, and PPF 1.15 times. Past performance is not an indication of future returns." },
      { type: 'paragraph', text: "That is why many parents use both. PPF holds the part of the goal that must be there, at a known size, whatever markets do. A SIP in the child's name holds the part that has time to ride out bad years and needs to stay flexible. How to split it depends on your income, your tax regime and what else you hold, so this page won't give you a ratio. If you have a daughter under 10, [Sukanya Samriddhi](/blog/sukanya-samriddhi-vs-mutual-funds/) pays more than PPF and is worth a look too. For a pension-style option, see [NPS Vatsalya](/blog/nps-vatsalya-for-your-child/)." },

      { type: 'heading', text: 'What most guides get wrong' },
      { type: 'subheading', text: '"Minor PPF accounts now earn only 4%"' },
      { type: 'paragraph', text: "Many reports from 2024 said this, and it isn't what the rule says. The Ministry of Finance's guidelines from 1 October 2024 apply to **irregular** accounts: ones opened against the scheme's rules, such as a second account for the same child, opened by the other parent or a grandparent. Those earn the post office savings rate (4%) until the child turns 18, and their 15 years count from then. A regular account, the only one for that child, earns the normal PPF rate. If your child has two, speak to your bank or post office about which one is the regular account." },
      { type: 'subheading', text: '"Open one for your child and double your PPF limit"' },
      { type: 'paragraph', text: "A child's account opened by you shares your ₹1.5 lakh. It adds room to the family's total only when it is opened by a parent who isn't already using their own full limit." },
      { type: 'subheading', text: '"It will be ready when they turn 18"' },
      { type: 'paragraph', text: "Only if you open it at the right time. Fifteen years from the end of the year of opening rarely matches an 18th birthday. Work the date out first, as above." },

      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'faq', items: [
        { q: 'Can I open a PPF account for my minor child?', a: "Yes. A parent or legal guardian can open one PPF account on behalf of each child under 18, at a post office or an authorised bank, with at least ₹500. Only one account is allowed per child, whichever guardian opens it." },
        { q: 'Is there a minimum age to open a PPF account for a child?', a: "No. The PPF Scheme, 2019 sets no minimum age, so a parent or legal guardian can open one for a newborn, with the birth certificate as proof of age. There is no maximum age for opening a PPF account either." },
        { q: 'Is the ₹1.5 lakh PPF limit separate for my child\'s account?', a: "No. The ₹1.5 lakh a year limit includes your own PPF and the account you opened on behalf of your child. The other parent's own limit is separate." },
        { q: 'What is the PPF interest rate for a minor account?', a: "The same as any PPF account: 7.1% a year for October to December 2026, reset every quarter. Only irregular accounts, such as a second account for the same child, earn the 4% post office savings rate until the child turns 18." },
        { q: "What happens to my child's PPF account when they turn 18?", a: "Your child applies to change the account's status from minor to major, with their own KYC, and runs it from then on. The account continues to its maturity date; the 15 years do not restart." },
        { q: 'Can I take money out of my child\'s PPF before it matures?', a: "A loan is possible from the 3rd to the 6th financial year and one partial withdrawal a year from the 7th, for the child's benefit. Early closure is allowed after 5 years for a life-threatening illness, higher education or a change of residency, at 1% less interest." },
        { q: 'PPF or mutual fund: which is better for my child?', a: "They do different jobs. PPF is tax-free, can't fall and has a fixed lock-in, but its rate is set by the government and can change. An equity mutual fund can return more or less, is taxed, and can be redeemed any time. Many parents use both. See the comparison table on this page." },
      ]},

      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { label: 'India Post: Public Provident Fund Scheme, 2019 (scheme text)', url: 'https://www.indiapost.gov.in/documents/offerings/schemesandservices/posb/PublicProvidentFundScheme2019English.pdf' },
        { label: 'India Post: SB Order 22/2023, amendment to premature closure interest (in force 9 November 2023)', url: 'https://www.indiapost.gov.in/documents/posb/SB22_2023ECE_9187.pdf' },
        { label: 'National Savings Institute (Ministry of Finance): PPF interest rate history', url: 'https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=178' },
        { label: 'Business Today: Ministry of Finance guidelines on irregular PPF accounts for minors, from 1 October 2024', url: 'https://www.businesstoday.in/personal-finance/news/story/ppf-rule-change-from-oct-1-these-accounts-for-minors-can-invite-penalty-do-you-have-any-445440-2024-09-11' },
        { label: 'Section 123, Income-tax Act, 2025 and Schedule XV (deductions, earlier 80C)', url: 'https://easevalue.com/income-tax-act-2025/section-123' },
      ]},
    ],
  },
  {
    id: 13,
    slug: 'child-plans-vs-mutual-funds',
    datePublished: '2026-11-30T10:00:00+05:30',
    title: "Child insurance plans vs mutual funds: what you're actually paying for",
    seoTitle: 'Child insurance plans vs mutual funds | Nuberry',
    subtitle: 'A child plan bundles life cover and investing in one policy. Here is what that costs, and when a term plan plus a SIP does both jobs better.',
    topic: 'Comparison',
    readingTime: '8 min',
    metaDescription: 'A child plan bundles life cover and investing. Here is what the charges, lock-ins and tax rules cost you, and when a term plan plus a SIP does better.',
    body: [
      { type: 'paragraph', text: "A child insurance plan does two jobs at once: it insures the parent and invests for the child. For most families, a separate term insurance plan plus a mutual fund SIP does both jobs better, because you get more cover for less money and your investment isn't eaten by charges or locked in. The child plan's one real advantage, a premium waiver if the parent dies, is something a large enough term plan already covers." },
      { type: 'paragraph', text: "That doesn't mean every child plan is a mistake. If you already hold one, stopping it can cost you more than continuing. This page explains what you're paying for, and how to decide either way." },
      { type: 'callout', title: "Nuberry doesn't sell insurance", text: 'We are a mutual fund distributor. This page names no insurer or plan, and it is general information, not advice on your policy.' },
      {
        type: 'key_facts', title: 'Key facts',
        items: [
          'A child plan is a life insurance policy on the parent. It comes as a ULIP (market-linked) or a traditional endowment or money-back plan (guaranteed or bonus-based).',
          'Most traditional plans return 4 to 6% a year over the whole term.',
          'ULIPs carry several charges. The fund management charge alone can be up to 1.35% a year, and premium allocation and mortality charges come on top.',
          'ULIPs have a 5-year lock-in. Traditional plans pay little if you exit in the first few years.',
          "The maturity payout is tax-free only if your yearly premium isn't too high. For ULIPs bought since 1 February 2021, your premiums across all such ULIPs must stay within ₹2.5 lakh a year. For traditional plans bought since 1 April 2023, the limit is ₹5 lakh a year across all such policies. Above that, the payout is taxed. A ₹1 lakh a year child plan is well within both.",
          "A term plan for the parent plus a SIP in the child's name gives far higher cover and keeps the money flexible.",
        ],
      },

      { type: 'heading', text: 'What is a child plan, really?' },
      { type: 'paragraph', text: 'A child plan is a life insurance policy where the parent is insured and the child is the beneficiary. It is sold for a goal (college, a wedding), with payouts timed to that age. There are two kinds, and they work very differently.' },
      { type: 'subheading', text: 'Traditional child plans (endowment or money-back)' },
      { type: 'bullet_list', items: [
        'You pay a fixed premium. The insurer promises a guaranteed amount, sometimes plus bonuses, at set ages.',
        'The return is low because the insurer invests mostly in safe debt and keeps a margin. Most traditional plans have an internal rate of return of 4 to 6% a year over 20 to 30 years.',
        'Exiting early is costly. Surrender value now starts after the first policy year if a full year\'s premium is paid, under IRDAI rules in force since 1 October 2024, but in the early years it is still well below what you paid.',
      ]},
      { type: 'subheading', text: 'ULIP child plans (market-linked)' },
      { type: 'bullet_list', items: [
        'Your premium buys units in equity or debt funds run by the insurer, after charges are taken out.',
        "There is a 5-year lock-in. You can't withdraw before that.",
        'Returns depend on the market, like a mutual fund, but with insurance charges deducted along the way.',
      ]},
      { type: 'table', caption: 'Where the money goes in a ULIP. GST applies on top of these charges. A mutual fund has one cost, its expense ratio, already reflected in the NAV.', headers: ['Charge', 'What it pays for', "How it's taken"], rows: [
        ['Premium allocation', 'Distributor commission and set-up costs', 'A cut from each premium before it is invested, highest in the early years'],
        ['Mortality', 'The life cover on the parent', 'Monthly, by cancelling units; rises with age and cover'],
        ['Policy administration', 'Servicing the policy', 'Monthly, by cancelling units'],
        ['Fund management', 'Running the fund', 'Daily from the fund value, capped at 1.35% a year'],
        ['Premium waiver rider', 'Paying future premiums if the parent dies', 'Extra charge, often built into child plans'],
      ]},

      { type: 'heading', text: 'A worked example: ₹1 lakh a year for 15 years' },
      { type: 'paragraph', text: 'A parent aged 30 has a 3-year-old and can set aside ₹1 lakh a year until the child turns 18. Here are two ways to use it. All returns are assumptions, not projections, and are shown at more than one rate.' },
      { type: 'subheading', text: 'Option A: a traditional child plan' },
      { type: 'bullet_list', items: [
        '₹1 lakh a year goes into the policy for 15 years: ₹15 lakh paid in.',
        'At an assumed 4 to 6% a year, the payout at 18 would be roughly ₹20.8 lakh to ₹24.7 lakh, tax-free within the limits above.',
        'Life cover is usually around 10 times the annual premium, so about ₹10 lakh.',
      ]},
      { type: 'subheading', text: "Option B: a term plan for the parent, plus a SIP in the child's name" },
      // Term premium: 8 online quotes, Nov 2026, 30-year-old non-smoker, ₹1 crore cover to age 45. Year-2-onwards prices ran ₹7,540 to ₹10,013, middle about ₹7,980.
      { type: 'bullet_list', items: [
        'About ₹8,000 a year buys a term plan with ₹1 crore of cover until age 45 (the middle of online quotes for a 30-year-old non-smoker in November 2026; get a real quote for your age and health).',
        'The other ₹92,000 a year goes into an equity mutual fund SIP: ₹13.8 lakh invested.',
        'At an assumed 8% a year, that would be about ₹27.0 lakh at 18, or about ₹25.5 lakh after tax if it is all sold at once.',
        'At an assumed 10% a year, it would be about ₹32.2 lakh, or about ₹30.0 lakh after tax.',
        'Life cover is ₹1 crore, 10 times more than Option A.',
      ]},
      { type: 'assume', title: 'How these are worked out', text: 'Premiums and SIP amounts paid once a year at the start of each year for 15 years, compounded yearly at the stated rate. Tax in Option B is long-term equity gains at 12.5% above ₹1.25 lakh, in one go; selling in parts across a few years after the child turns 18 would cut it further. These rates are assumptions, not promises. Equity funds can and do lose money.' },
      { type: 'paragraph', text: "**What this shows:** even at a modest 8%, Option B ends up slightly ahead of the child plan's best case, by about ₹0.8 lakh after tax, with ten times the life cover and no lock-in. At 10% the gap is over ₹5 lakh. The child plan comes out ahead only if markets do badly for 15 years in a row, and that is the risk you are paying insurance charges to avoid." },

      { type: 'heading', text: 'Child plan vs term plan + mutual funds, side by side' },
      { type: 'table', headers: ['', 'Traditional child plan', 'ULIP child plan', "Term plan + SIP in child's name"], rows: [
        ['Typical return', '4 to 6% a year', 'Market-linked, minus insurance charges', "Market-linked, minus the fund's expense ratio"],
        ['Life cover', 'Usually about 10x the annual premium', 'Usually about 10x the annual premium', 'As much as you buy; ₹1 crore is common'],
        ['If the parent dies', 'Insurer pays future premiums (premium waiver) and the plan continues', 'Same, if the waiver is included', 'Term plan pays the family a lump sum; the SIP can continue from it'],
        ['Lock-in', 'Costly to exit in early years', '5 years', 'None (ELSS has 3 years)'],
        ['Charges', 'Built into the low return, not shown', 'Premium allocation, mortality, admin, fund management, GST', 'Expense ratio only'],
        ['Tax on maturity', 'Tax-free if all such policies bought since 1 Apr 2023 together cost ₹5 lakh a year or less', 'Tax-free if all your ULIPs bought since 1 Feb 2021 together cost ₹2.5 lakh a year or less; above that, gains are taxed', "Long-term equity gains taxed at 12.5% above ₹1.25 lakh a year; after 18, in the child's own hands"],
        ['Flexibility', 'Fixed premium for the full term', 'Can switch funds; premium fixed', 'Pause, increase or stop the SIP any time'],
        ['Who owns it', 'Policy is on the parent', 'Policy is on the parent', "Folio is in the child's name"],
      ]},
      { type: 'paragraph', text: "The premium waiver is the one feature a term plan doesn't copy directly. A term plan large enough to cover the remaining SIPs as well as the family's other needs does the same job, and usually for less." },

      { type: 'heading', text: 'Already holding a child plan?' },
      { type: 'paragraph', text: "Don't stop paying on impulse. Exiting has costs too, and the right answer depends on how far into the policy you are. You have three options." },
      { type: 'steps', items: [
        { title: 'Continue', text: 'This often makes sense if you are more than halfway through a traditional plan. Most of its costs are already paid, and the rest of the term earns its guaranteed rate.' },
        { title: 'Make it paid-up', text: 'Stop paying premiums and keep a reduced sum assured until maturity. Your policy document gives the formula.' },
        { title: 'Surrender', text: "Take the surrender value now. Under IRDAI rules in force since 1 October 2024, a special surrender value is payable once a full year's premium has been paid, but in the early years it is often well below what you've put in. For a ULIP still inside its 5-year lock-in, the money moves to a discontinued fund and is paid out only after the lock-in ends." },
      ]},
      { type: 'paragraph', text: "**How to decide:** ask your insurer for the current surrender value and paid-up value in writing. Compare them with what you'd have if you invested the same money elsewhere for the remaining years. Whatever you choose, buy a term plan first if you don't already have enough cover. Never cancel a policy before the new cover is active." },
      { type: 'callout', title: 'General information, not advice', text: "Nuberry doesn't sell insurance. For a decision on a specific policy, speak to a SEBI-registered investment adviser or a licensed insurance adviser." },

      // AKSHAY: voice pass. Rewrite this section in your own words; the argument is below, the opinions should be yours.
      { type: 'heading', text: 'What most guides get wrong' },
      { type: 'subheading', text: 'They compare returns and skip the cover' },
      { type: 'paragraph', text: "Most comparisons put a child plan's return next to a mutual fund's and stop. The bigger gap is protection. A child plan with ₹1 lakh a year of premium usually insures the parent for about ₹10 lakh. That doesn't replace even two years of a family's income. Spending the same money as a term plan plus a SIP gets roughly ₹1 crore of cover. If the point is to protect the child's future, the cover is what matters." },
      { type: 'subheading', text: "The name suggests the child owns it, but they don't" },
      { type: 'paragraph', text: "A \"child plan\" is a policy on the parent. The child is the beneficiary, not the owner. A mutual fund folio opened in a minor's name belongs to the child from the first instalment." },
      { type: 'subheading', text: 'They plan with a frightening cost target' },
      { type: 'paragraph', text: "A target built on costs rising 10% a year can push parents towards bigger premiums than they need. Official data puts education inflation across India at about 5% a year from 2013 to 2025, and it varies by state: see [how fast education costs rose in your state](/blog/education-inflation-india-by-state/). Start from a realistic number, add a buffer you choose, then decide how much protection and how much investment you need." },

      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'faq', items: [
        { q: 'Is a child insurance plan a good investment?', a: 'As an investment, usually not. Traditional plans return 4 to 6% a year, and ULIPs carry insurance charges on top of fund costs. Its strength is the premium waiver, which a large enough term plan also covers.' },
        { q: 'What is the premium waiver benefit?', a: 'If the insured parent dies, the insurer pays the remaining premiums and the plan continues to maturity. A term plan pays a lump sum instead, which the family can use to keep investing.' },
        { q: 'Is the maturity amount from a child plan tax-free?', a: 'Only within limits. ULIPs issued from 1 February 2021 are tax-free at maturity if your total ULIP premium stays within ₹2.5 lakh a year. Traditional policies issued from 1 April 2023 are tax-free if your total premium stays within ₹5 lakh a year. Death benefits are generally tax-free. Tax rules change, so confirm with a tax professional.' },
        { q: "Can I invest in a mutual fund in my child's name instead?", a: "Yes. You open a folio in your child's name, with you as guardian, and start a SIP. The child doesn't need a PAN. See our guide to mutual funds for your child." },
        { q: 'Should I surrender my existing child plan?', a: 'Not automatically. Get the surrender and paid-up values from your insurer, compare them with the alternative, and make sure you have term cover in place before you exit anything.' },
      ]},
      { type: 'paragraph', text: "For how a folio in your child's name works, read [Mutual funds for your child: the complete guide](/blog/mutual-funds-for-your-child/). For the scheme parents most often compare with a mutual fund, see [Sukanya Samriddhi vs mutual funds](/blog/sukanya-samriddhi-vs-mutual-funds/), and for tax before 18, [how clubbing works](/blog/tax-on-investments-in-childs-name-clubbing/)." },

      { type: 'heading', text: 'Sources' },
      // ULIP lock-in and discontinued-fund rule checked 29 Nov 2026 against Axis Max Life, HDFC Life and Canara HSBC Life explainers; all three agree.
      { type: 'sources', items: [
        { label: 'Income Tax Department: CBDT Circular 2 of 2022 on the ₹2.5 lakh ULIP premium limit (section 10(10D))', url: 'https://www.incometaxindia.gov.in/documents/20117/6507196/Circular-2-2022.pdf/6cf1f962-b169-d11b-b497-f010205c5f68?t=1762868627258' },
        { label: 'Business Today: tax on life insurance policies from 1 April 2023 (₹5 lakh premium limit)', url: 'https://www.businesstoday.in/personal-finance/tax/story/heres-all-you-need-to-know-about-the-taxability-of-life-insurance-policies-from-april-1-394677-2023-08-18' },
        { label: "Business Standard: traditional plans' 4 to 6% internal rate of return", url: 'https://www.business-standard.com/finance/personal-finance/early-in-the-tenure-of-non-linked-policy-you-don-t-like-surrender-it-124041100852_1.html' },
        { label: 'Axis Max Life: what happens if you stop paying ULIP premiums (discontinued policy fund and the 5-year lock-in)', url: 'https://www.axismaxlife.com/blog/investments/what-happens-if-i-stop-paying-my-ulip-premium' },
        { label: 'Business Today: new IRDAI surrender value rules from 1 October 2024', url: 'https://www.businesstoday.in/personal-finance/insurance/story/new-irdai-rules-life-insurance-policyholders-to-get-higher-early-exit-payouts-from-today-448264-2024-10-01' },
        { label: 'Morningstar India: ULIP charges and the 1.35% fund management cap', url: 'https://morningstar.in/posts/28760/5-ulip-charges-you-must-know.aspx' },
      ]},
    ],
  },
  {
    id: 12,
    slug: 'education-inflation-india-by-state',
    datePublished: '2026-11-30T10:00:00+05:30',
    dateModified: '2026-12-16T12:00:00+05:30',
    title: 'How fast are education costs rising in your state?',
    seoTitle: 'Education inflation rate in India: 5% a year, by state | Nuberry',
    subtitle: "Across India, education costs went up about 5.0% a year from 2013 to 2025, and 3.9% in the 12 months to November 2026. By state, it ranges from 2.7% to 6.5% a year, from 13 years of the government's official price data.",
    topic: 'Research',
    readingTime: '6 min',
    metaDescription: "Education inflation in India averaged 5.0% a year from 2013 to 2025, and 3.9% in the 12 months to November 2026 (MoSPI CPI). See all 22 states.",
    waitlist: {
      title: 'Saving for their education?',
      text: "Nuberry opens a mutual fund folio in your child's name and runs the SIP for you, with a goal built on numbers like these. Join the waitlist and we'll tell you the day it opens.",
    },
    dataset: {
      doi: '10.5281/zenodo.24601339',
      name: 'Education Inflation in India by State, 2013 to 2025 (CPI Education Sub-group, Derived Annual Rates)',
      description: "Average yearly change in MoSPI's Consumer Price Index (base 2012=100) for Education, for 22 states and All India, rural, urban and combined, 2013 to 2025, compared with the general index; the latest year-on-year change from the 2024=100 series; and an education index by state rebased to 2013=100.",
      license: 'https://creativecommons.org/licenses/by/4.0/',
      temporalCoverage: '2013-01/2026-11',
      keywords: ['education inflation', 'consumer price index', 'India', 'states', 'school fees', 'education planning'],
      files: ['/data/education-inflation-study/nuberry-education-inflation-by-state-2013-2025.csv', '/data/education-inflation-study/nuberry-education-index-by-state-2013-equals-100.csv'],
    },
    body: [
      // AKSHAY: rewrite these two paragraphs in your own voice.
      { type: 'paragraph', text: "When you plan for your child's education, one number decides a lot: how fast costs will go up each year. Get it too low and you fall short. Get it too high and the goal can look impossible." },
      { type: 'paragraph', text: "The government tracks this every month, state by state. We looked at 13 years of that data, from 2013 to 2025. Across India, education costs went up about 5.0% a year. But it depends a lot on where you live: from 6.5% a year in Andhra Pradesh to 2.7% in Delhi." },
      {
        type: 'key_facts', title: 'What the data shows',
        items: [
          '**Across India, education costs went up about 5.0% a year** from 2013 to 2025. Something that cost ₹1 lakh in 2013 cost about ₹1.80 lakh in 2025.',
          '**That is about the same pace as everyday prices**, which went up 4.9% a year.',
          '**Your state matters.** Fastest: Andhra Pradesh (6.5%), Telangana (6.4%), Tamil Nadu (5.8%). Slowest: Delhi (2.7%), Maharashtra (3.7%), Chhattisgarh (3.9%).',
          '**School and college fees went up the fastest**, about 5.1% a year. Tuition and coaching went up 4.3%, books and stationery 4.1%.',
          '**In the last 12 months** (to November 2026), education costs across India went up 3.9%.',
        ],
      },
      { type: 'callout', title: 'Where do these numbers come from?', text: "Every month, the Ministry of Statistics and Programme Implementation (MoSPI) checks the prices of hundreds of everyday things, from vegetables to school fees, in towns and villages across India. This is called the Consumer Price Index, or CPI. It is the same data behind the inflation figure you hear on the news. Inside it is a separate number just for education: school and college fees, tuition and coaching, books and stationery. That is the number we used." },

      { type: 'heading', text: 'How fast did education costs go up in your state?' },
      { type: 'paragraph', text: 'Choose your state to see its number.' },
      { type: 'edu_picker', id: 'your-state' },

      {
        type: 'caution', title: 'Before you use these numbers',
        items: [
          '**It is an average.** It mixes government and private schools and colleges. A premium private school or a professional college can go up much faster than your state\'s number.',
          '**It does not include studying abroad.** Foreign university fees are not part of this data.',
          '**It looks back, not forward.** These numbers show what happened from 2013 to 2025. Costs in the future can go up faster or slower.',
        ],
      },

      { type: 'heading', text: 'All 22 states side by side' },
      { type: 'edu_chart' },
      { type: 'table', caption: 'Average rise in education costs and in everyday prices each year, 2013 to 2025, whole state. Last 12 months: November 2025 to November 2026. Source: MoSPI Consumer Price Index. Analysis: Nuberry.', headers: ['State', 'Education costs, rise a year', 'Everyday prices, rise a year', 'Last 12 months'], rows: [["**All India**", "5.0%", "4.9%", "3.9%"], ["Andhra Pradesh", "6.5%", "5.0%", "7.3%"], ["Telangana", "6.4%", "5.2%", "5.9%"], ["Tamil Nadu", "5.8%", "5.2%", "7.6%"], ["Haryana", "5.7%", "4.9%", "3.7%"], ["Jammu & Kashmir", "5.6%", "5.5%", "3.5%"], ["Punjab", "5.6%", "4.6%", "4.0%"], ["Rajasthan", "5.5%", "4.8%", "3.1%"], ["Kerala", "5.4%", "5.6%", "4.6%"], ["Madhya Pradesh", "5.2%", "4.8%", "3.4%"], ["Karnataka", "5.2%", "5.1%", "1.3%"], ["Odisha", "5.1%", "4.9%", "2.2%"], ["Assam", "5.0%", "5.0%", "2.6%"], ["Himachal Pradesh", "4.9%", "4.4%", "1.9%"], ["Jharkhand", "4.8%", "4.6%", "4.1%"], ["Uttar Pradesh", "4.7%", "4.8%", "3.2%"], ["West Bengal", "4.5%", "5.0%", "1.8%"], ["Bihar", "4.5%", "4.6%", "2.8%"], ["Gujarat", "4.4%", "4.6%", "5.0%"], ["Uttarakhand", "4.3%", "4.9%", "2.1%"], ["Chhattisgarh", "3.9%", "4.5%", "2.7%"], ["Maharashtra", "3.7%", "4.8%", "4.0%"], ["Delhi", "2.7%", "4.0%", "-0.1%"]] },
      { type: 'paragraph', text: "**Which states are not included?** MoSPI publishes a separate education number for 22 states only. Goa, the north-eastern states other than Assam (Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim and Tripura) and the union territories (Andaman and Nicobar Islands, Chandigarh, Dadra and Nagar Haveli and Daman and Diu, Ladakh, Lakshadweep and Puducherry) are not covered. Delhi and Jammu and Kashmir are." },

      { type: 'heading', text: 'Which education costs went up the most?' },
      { type: 'paragraph', text: 'The education number is made of five parts. Here is how each one moved across India. These start in 2014, the first year MoSPI published them separately.' },
      { type: 'table', caption: 'All India, average rise a year, 2014 to 2025. Source: MoSPI Consumer Price Index. Analysis: Nuberry.', headers: ['What you pay for', 'Rise a year'], rows: [
        ['School and college fees', '5.1%'],
        ['Private tuition and coaching', '4.3%'],
        ['Books', '4.1%'],
        ['Stationery and photocopying', '4.1%'],
        ['Other costs, such as online courses', '4.1%'],
      ]},
      { type: 'paragraph', text: "MoSPI has also started splitting education by level. In the 12 months to November 2026, pre-school and primary school (up to class 5) went up 5.0% across India, secondary school (class 6 to 12) 4.4% and college 2.0%." },

      { type: 'heading', text: 'What happened in the last 12 months?' },
      { type: 'paragraph', text: "Across India, education costs went up 3.9% in the 12 months to November 2026. A few states moved far from their usual pace. Tamil Nadu went up 7.6% and Andhra Pradesh 7.3%, while Karnataka went up just 1.3%. Delhi shows how much one month can move this number. Its education prices jumped about 10% in a single month, November 2025, and have barely moved since. So Delhi's 12-month rise was 10.1% up to October 2026, then about zero (-0.1%) in November, once that jump dropped out of the 12 months. A single year can jump around a lot, so the 13-year number is the better guide for long-term planning." },

      // AKSHAY: this section is where your own view goes. Rewrite it in your voice.
      { type: 'heading', text: 'What this means for your planning' },
      { type: 'paragraph', text: "Start with your own state's number. A parent in Hyderabad and a parent in Mumbai saw very different rises over the same 12 years, so one national figure can be off for your family. But treat it as a starting point, not a prediction: states that rose fastest from 2013 to 2019 were often not the fastest from 2019 to 2025." },
      { type: 'paragraph', text: "Then think about the kind of education you are planning for. Many plans use 10% a year as a safe buffer. If your child may go for a private professional degree or study abroad, a higher number like that can make sense, because those costs are not well covered by this data. It helps to know which part of your number comes from the data and which part is a buffer you chose." },

      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'faq', items: [
        { q: 'What is the education inflation rate in India?', a: "According to the government's Consumer Price Index, education costs in India went up about 5.0% a year from 2013 to 2025. In the 12 months to November 2026, they went up 3.9%." },
        { q: 'Which state has the highest education inflation?', a: 'From 2013 to 2025, education costs went up fastest in Andhra Pradesh (6.5% a year), Telangana (6.4%) and Tamil Nadu (5.8%), and slowest in Delhi (2.7%), Maharashtra (3.7%) and Chhattisgarh (3.9%).' },
        { q: 'Is 10% education inflation realistic?', a: 'Across India the official data shows about 5% a year from 2013 to 2025, and no state averaged more than 6.5%. Many plans still use 10% as a buffer, which can make sense for costly courses such as private professional degrees or study abroad that this data does not cover well.' },
        { q: 'How much have school fees gone up in India?', a: 'School and college fees went up about 5.1% a year across India from 2014 to 2025, the fastest of all education costs. Individual schools can be very different from this average.' },
        { q: 'What are CPI and MoSPI?', a: "MoSPI is the Ministry of Statistics and Programme Implementation, the government department that publishes India's official statistics. CPI, the Consumer Price Index, is its monthly measure of how prices change for things households buy, including a separate measure for education." },
        { q: 'Why is my state not in the list?', a: 'MoSPI publishes a separate education number for 22 states only. Goa, most north-eastern states (all except Assam) and the union territories are not covered.' },
      ]},

      {
        type: 'data_download', id: 'data', source: 'data:education-inflation-study',
        title: 'Get the data',
        text: 'The numbers for every state, including towns and villages separately, the education cost level for each year, and a note on how we worked it out. Free to use with credit to Nuberry and a link to this page.',
        files: [
          { path: '/data/education-inflation-study/nuberry-education-inflation-by-state-2013-2025.csv', label: 'Education inflation by state', note: 'Every state, whole state, towns and villages' },
          { path: '/data/education-inflation-study/nuberry-education-index-by-state-2013-equals-100.csv', label: 'Education cost level by year', note: 'Each state, 2013 to 2025 (2013 = 100)' },
          { path: '/data/education-inflation-study/README.txt', label: 'How we worked it out', note: 'The method behind every number' },
        ],
      },
      { type: 'callout', title: 'Cite this study', text: "Kumar, A. (2026). Education Inflation Across Indian States, 2013 to 2025: Data and Code, version 1.0. Zenodo. [doi.org/10.5281/zenodo.24601339](https://doi.org/10.5281/zenodo.24601339). The archived copy holds the same data, a README, the analysis code and extra robustness checks, under a CC BY 4.0 licence." },

      { type: 'heading', text: 'How we worked it out' },
      { type: 'paragraph', text: "We took MoSPI's monthly education price data for each state from 2013 to 2025, and its general price data for comparison. For each year we averaged the 12 months, then worked out the average rise per year between 2013 and 2025. \"Whole state\" means towns and villages together, the way MoSPI combines them. The last-12-months figures come from MoSPI's newer price series, which started in 2025. The full method and the code are in the download files and in our public code repository." },
      { type: 'paragraph', text: "If you have read our [18-year SIP study](/blog/sip-from-birth-to-18-what-the-data-shows/), it found education costs went up about 5.5% a year. That study covered 2011 to 2026, which includes two years of higher inflation that this one leaves out. To plan with your own numbers, try the [SIP calculator](/calculator/), or read our [guide to mutual funds for your child](/blog/mutual-funds-for-your-child/)." },

      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { label: 'MoSPI eSankhyiki: Consumer Price Index data', url: 'https://esankhyiki.mospi.gov.in/macroindicators?product=cpi' },
        { label: 'PIB: first release of the new Consumer Price Index series (12 February 2026)', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026212787501.pdf' },
      ]},
    ],
  },
  {
    id: 11,
    slug: 'nps-vatsalya-for-your-child',
    datePublished: '2026-11-18T18:00:00+05:30',
    title: 'Is NPS Vatsalya good for your child? The rules at 18, vs PPF and mutual funds',
    seoTitle: 'NPS Vatsalya for your child: rules at 18, vs PPF and MF | Nuberry',
    subtitle: 'What you can take out before 18, the ₹8 lakh rule when your child turns 18, how it is taxed, and where PPF or a mutual fund fits better. Checked against the 2025 guidelines and the NPS Trust FAQ of June 2026.',
    topic: 'Comparison',
    readingTime: '9 min',
    metaDescription: "NPS Vatsalya explained for parents: 25% partial withdrawals, the ₹8 lakh rule at 18, tax in the old and new regimes, and how it compares with PPF and mutual funds.",
    waitlist: {
      title: 'Weighing a mutual fund in their name too?',
      text: "Nuberry opens a mutual fund folio in your child's name and runs the SIP for you, and gives your child their own view of it as they grow. Join the waitlist and we'll tell you the day it opens.",
    },
    body: [
      // AKSHAY: rewrite these two paragraphs in your own voice.
      { type: 'paragraph', text: "NPS Vatsalya is a pension account in your child's name. It is a good fit if you want money that stays invested for decades at very low cost, and you file under the old tax regime. It is a poor fit if the money is meant for college at 18, because very little of it can come out before then, and once the balance passes ₹8 lakh, 20% of it must buy a pension annuity if your child exits." },
      { type: 'paragraph', text: "Most pages about NPS Vatsalya stop at \"start with ₹250\" and \"extra ₹50,000 tax deduction\". This one covers what happens to the money at 18, which is the part that decides whether it suits you, and puts it next to PPF and mutual funds with the same numbers. A disclosure first: Nuberry distributes mutual funds and earns a commission from fund houses on them. Nuberry doesn't offer NPS Vatsalya today and earns nothing on it." },
      {
        type: 'key_facts', title: 'Key facts',
        items: [
          "**Who it's for:** any Indian citizen under 18, including NRIs and OCIs. One account per child, opened and run by a parent or guardian until 18.",
          '**How much:** at least ₹250 at opening and ₹250 a financial year. No upper limit. Relatives and friends can contribute as gifts.',
          '**Where the money goes:** you pick one PFRDA-registered pension fund. Returns are market-linked and not guaranteed. Funds can now put up to 100% in equity under their own allocation pattern.',
          "**Before 18:** up to two partial withdrawals, only after 3 years, only for the child's education, specified illness or disability above 75%, and each capped at 25% of what you have paid in, not of the balance.",
          '**At 18 to 21:** your child completes fresh KYC and can stay in the scheme until 21, move the whole balance into regular NPS, or exit. Exit means up to 80% as cash and at least 20% into an annuity, unless the balance is ₹8 lakh or less.',
          '**Tax:** contributions qualify for up to ₹50,000 under Section 124(4) of the Income-tax Act, 2025 (earlier 80CCD(1B)), in the old regime only. No deduction in the new regime.',
        ],
      },

      { type: 'heading', text: 'What is NPS Vatsalya, in plain terms?' },
      { type: 'paragraph', text: 'It is the National Pension System, opened early. The account gets its own Permanent Retirement Account Number (PRAN) in your child\'s name, you choose a pension fund to manage the money, and you pay in whenever you like, as long as it is at least ₹250 a year. The scheme was launched on 18 September 2024. PFRDA replaced its first set of rules with the NPS Vatsalya Scheme Guidelines 2025, issued on 7 January 2026, which loosened withdrawals and changed what happens at 18.' },
      { type: 'paragraph', text: "Skipping a year doesn't close the account before 18. You can open it online through eNPS or through a bank or other Point of Presence, with your child's date of birth proof and your own KYC and PAN." },

      { type: 'heading', text: 'How much can you take out before your child turns 18?' },
      { type: 'paragraph', text: 'Not much, and only for three reasons. The rules allow partial withdrawals:' },
      { type: 'bullet_list', items: [
        '**After 3 years** from the date the account was opened.',
        "**For three purposes only:** your child's education, treatment of a specified illness, or a disability of more than 75%.",
        "**Up to 25% of your own contributions,** not of the balance. If you have paid in ₹9 lakh, a withdrawal is capped at ₹2.25 lakh, even if the account is worth ₹18 lakh.",
        '**Twice before 18,** and twice more between 18 and 21 once your child has completed KYC.',
      ]},
      { type: 'paragraph', text: 'A mutual fund in your child\'s name has none of these limits. The money can be redeemed whenever it is needed, though it must be paid into the child\'s own bank account. That freedom cuts both ways: it is also easier to spend.' },

      { type: 'heading', text: 'What happens when your child turns 18?' },
      { type: 'paragraph', text: 'Your child takes over. They complete fresh KYC and add their own nominee, and from then on they decide. Until they complete KYC, nothing can be done with the account. Between 18 and 21 they have three choices:' },
      { type: 'bullet_list', items: [
        '**Stay in NPS Vatsalya** until 21, with two more partial withdrawals allowed on the same conditions.',
        '**Move the whole balance into regular NPS,** where it stays invested for retirement under the normal NPS rules.',
        '**Exit.** If the balance is ₹8 lakh or less, all of it can be withdrawn. If it is more, up to 80% can be taken as cash and at least 20% must be used to buy an annuity, a monthly pension that starts right away.',
      ]},
      { type: 'paragraph', text: 'If your child makes no choice by 21, the account moves automatically into a higher-equity NPS scheme with the same pension fund. It does not pay out on its own.' },

      { type: 'heading', text: 'What could ₹5,000 a month add up to by 18?' },
      { type: 'paragraph', text: 'Say your child is 1. You put in ₹5,000 a month for 15 years, ₹9 lakh in all, and leave it invested until they turn 18. Here is what NPS Vatsalya could hold at 18, and how much of it could come out as cash if your child exits.' },
      { type: 'table', headers: ['Assumed return a year', 'Balance at 18', 'Most they can take as cash', 'Must buy an annuity'], rows: [
        ['8%', '₹19.8 lakh', '₹15.9 lakh', '₹4.0 lakh'],
        ['10%', '₹24.3 lakh', '₹19.4 lakh', '₹4.9 lakh'],
        ['12%', '₹29.9 lakh', '₹23.9 lakh', '₹6.0 lakh'],
      ], caption: 'Value of ₹5,000 a month for 15 years from age 1, ₹9 lakh paid in, left invested to 18. Before tax and charges.' },
      { type: 'assume', title: 'How these are worked out', text: 'Contributions at the start of each month for 15 years, compounded monthly at the monthly equivalent of the stated yearly rate, then left invested for two more years. No partial withdrawals. Charges are left out; they are low in NPS but not zero. These rates are assumptions, not promises. Market-linked returns can be higher or lower than this, and can be negative over short periods. Try your own numbers in the [SIP calculator](/calculator/).' },
      { type: 'paragraph', text: "Look at the last column. The ₹8 lakh line is low for anyone saving seriously. At ₹5,000 a month and 10% a year, the balance crosses ₹8 lakh in under nine years. To stay under it at 18 on the same return and timeline, you would need to keep contributions to about ₹1,650 a month. Above that, a slice of the money becomes a pension for an 18-year-old, or the whole balance moves into regular NPS." },

      { type: 'heading', text: 'How is NPS Vatsalya taxed?' },
      { type: 'subheading', text: 'When you pay in' },
      { type: 'paragraph', text: "Contributions qualify for a deduction of up to ₹50,000 a year under Section 124(4) of the Income-tax Act, 2025 (earlier 80CCD(1B)), but only if you file under the old regime. The new regime, now the default, has no deduction for it. The law caps the deduction under that provision at ₹50,000 in total, so if you already claim the full ₹50,000 for your own NPS, your child's account appears to add nothing more. Check this with a tax professional before counting on it." },
      { type: 'subheading', text: 'While it stays invested' },
      { type: 'paragraph', text: "Gains inside the NPS account are not taxed year by year. That matters for a child's account, because gains you take from a mutual fund in your child's name are clubbed with your income until 18 and taxed at your rates. The details are in our [guide to clubbing](/blog/tax-on-investments-in-childs-name-clubbing/)." },
      { type: 'subheading', text: 'When money comes out' },
      { type: 'paragraph', text: "Partial withdrawals within the 25% limit are tax-free in both regimes. At exit, the NPS Trust's FAQ says a lump sum of up to 60% of the balance is tax-free and the amount used to buy an annuity is not taxed at that point. The tax exemption covers only 60%, and the 2026 Budget did not extend it, so the slice between 60% and 80% is expected to be taxed as your child's income at their slab rate. Annuity income is taxable when it is paid. Tax rules change. Confirm how they apply to you with a tax professional before acting." },

      { type: 'heading', text: 'NPS Vatsalya vs PPF (Public Provident Fund) vs mutual funds' },
      { type: 'paragraph', text: 'The three suit different jobs. The table shows where each one stands on the things that decide it.' },
      { type: 'table', text: true, headers: ['', 'NPS Vatsalya', 'PPF in your child\'s name', 'Equity mutual fund in their name'], rows: [
        ['Return', 'Market-linked, not guaranteed', '7.1% a year (Oct to Dec 2026), set every quarter', 'Market-linked, not guaranteed'],
        ['Can it fall in value?', 'Yes', 'No', 'Yes'],
        ['How much', '₹250 a year minimum, no maximum', '₹500 to ₹1.5 lakh a year, shared with your own PPF', 'Usually from ₹100 to ₹500 a month, no maximum'],
        ['Money out before 18', '25% of contributions, twice, after 3 years, for education, illness or disability only', 'Partial withdrawal from the 7th financial year; loan from the 3rd to the 6th', 'Any time'],
        ['At 18', 'Stay to 21, move to NPS, or exit. Over ₹8 lakh, 20% must buy an annuity', 'Child runs the account; it matures 15 years after opening', 'Child takes over after changing the folio from minor to major'],
        ['Deduction on deposits', 'Up to ₹50,000, old regime only', 'Within ₹1.5 lakh under Section 123, old regime only', 'None (except ELSS, old regime)'],
        ['Tax on growth', 'Not taxed yearly; partly taxed at exit', 'Tax-free', 'Taxed when sold; clubbed with a parent until 18'],
      ], caption: 'Sources: NPS Vatsalya Scheme Guidelines 2025 (PIB, 13 January 2026); NPS Trust FAQ on NPS Vatsalya (updated 16 June 2026); National Savings Institute PPF rules; small savings rates for October to December 2026.' },

      { type: 'heading', text: 'NPS Vatsalya or PPF: which is better for a child?' },
      { type: 'paragraph', text: '**Short answer:** PPF suits money you want certain and free to use at 18. NPS Vatsalya suits long-term growth, if you are comfortable with part of it staying a pension. Here is how the numbers compare.' },
      { type: 'paragraph', text: 'Run the same ₹5,000 a month for 15 years through PPF at today\'s 7.1%, and it comes to about ₹18.7 lakh by 18 if you leave it in after the deposits stop. All of it is tax-free, none of it can fall, and none of it has to buy an annuity. That beats NPS Vatsalya at 8% on what your child can actually take out (₹15.9 lakh), and loses to it at 10% or more, before any tax on the NPS side.' },
      { type: 'paragraph', text: 'PPF has its own limits. The ₹1.5 lakh a year cap covers your own PPF and your child\'s together, the rate can be cut in any quarter, and the account runs on its own 15-year clock. NPS Vatsalya has no cap and much more equity, but it decides what the money can be used for at 18. If you want certainty and freedom at 18, PPF is the simpler tool. If you want long-term growth and are comfortable with part of it staying a pension, NPS Vatsalya can do more.' },

      { type: 'heading', text: 'Who is NPS Vatsalya a good fit for?' },
      { type: 'bullet_list', items: [
        "**Good fit:** you file under the old regime and haven't used the ₹50,000 NPS deduction yourself; you want a slice of money for your child that stays invested for decades; you like that it is hard to dip into; or relatives want to gift into something that can't be spent early.",
        '**Poor fit:** the money is for college fees at 17 or 18; you are on the new regime and the deduction was the main reason; you expect to put in more than about ₹1,650 a month and want it all available at 18; or you want to control exactly which shares or funds it holds.',
      ]},
      { type: 'paragraph', text: 'Many parents use more than one. A small NPS Vatsalya contribution for the long run can sit next to a SIP for the goals that have a date, such as education. How to split it depends on your income, tax regime and what else you hold, so this page won\'t give you a ratio. Our [complete guide to mutual funds for your child](/blog/mutual-funds-for-your-child/) covers the SIP side, and the [Sukanya Samriddhi comparison](/blog/sukanya-samriddhi-vs-mutual-funds/) covers the option for daughters.' },

      // AKSHAY: this section is where your own view goes. Rewrite it in your voice.
      { type: 'heading', text: 'What most guides get wrong' },
      { type: 'subheading', text: '"It\'s a savings scheme for your child\'s future"' },
      { type: 'paragraph', text: "It's a pension scheme. The money is built to reach retirement, and the rules at 18 show it: above ₹8 lakh, your child can't take everything out. They can move it into regular NPS, where it stays until retirement, or exit and put at least 20% into an annuity at 18. That can be the right choice. It just isn't the same as a college fund." },
      { type: 'subheading', text: '"You can withdraw 25% for education"' },
      { type: 'paragraph', text: "25% of what you paid in, not of what the account is worth. After years of returns those are very different numbers. In the ₹5,000 a month example, the account could hold ₹24 lakh at 18 while the most a partial withdrawal can reach is ₹2.25 lakh." },
      { type: 'subheading', text: '"An extra ₹50,000 tax deduction for every parent"' },
      { type: 'paragraph', text: 'Only in the old regime, which fewer salaried parents now use. And the ₹50,000 limit is one limit under that provision, so it appears to be shared with your own NPS contribution rather than added on top. For a parent on the new regime, NPS Vatsalya has no tax benefit on the way in.' },

      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'faq', items: [
        { q: 'Is NPS Vatsalya a good investment for my child?', a: 'It suits long-term money you are happy to see stay invested past 18, especially if you file under the old regime. It suits college fees poorly, because partial withdrawals before 18 are capped at 25% of contributions, and above ₹8 lakh at least 20% must buy an annuity if your child exits.' },
        { q: 'Can I withdraw from NPS Vatsalya for my child\'s education?', a: 'Yes, after 3 years from opening, up to 25% of the contributions made (not the balance), twice before 18 and twice between 18 and 21. Withdrawals are allowed only for education, specified illness or disability above 75%, and they are tax-free.' },
        { q: 'What happens to NPS Vatsalya when my child turns 18?', a: 'Your child completes fresh KYC and takes over. Until 21 they can stay in the scheme, shift the balance to regular NPS, or exit. On exit, all of it can be withdrawn if the balance is ₹8 lakh or less; otherwise up to 80% as cash and at least 20% into an annuity. If they choose nothing by 21, it moves to a higher-equity NPS scheme.' },
        { q: 'NPS Vatsalya or PPF: which is better for my child?', a: 'PPF pays a government-set, tax-free 7.1% (October to December 2026), cannot fall in value, and has no annuity rule. NPS Vatsalya is market-linked with more equity and no deposit cap, but restricts what comes out at 18. PPF suits certainty and access at 18; NPS Vatsalya suits long-term growth.' },
        { q: 'Can I claim the NPS Vatsalya deduction in the new tax regime?', a: 'No. The deduction of up to ₹50,000 under Section 124(4) of the Income-tax Act, 2025 (earlier 80CCD(1B)) is available only in the old regime. It also appears to share its ₹50,000 limit with your own NPS contribution.' },
        { q: 'What is the minimum amount for NPS Vatsalya?', a: '₹250 to open and ₹250 in each financial year, with no upper limit. Missing a year does not close the account before your child turns 18.' },
        { q: 'Can grandparents put money into NPS Vatsalya?', a: 'Yes. Relatives and friends can contribute to the account as gifts. The account is still run by the parent or guardian until the child turns 18.' },
      ]},

      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { label: 'PIB: PFRDA issues NPS Vatsalya Scheme Guidelines 2025 (13 January 2026)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2214246&reg=3&lang=1' },
        { label: 'NPS Trust: FAQs on NPS Vatsalya (updated 16 June 2026)', url: 'https://npstrust.org.in/sites/default/files/inline-files/FAQs_NPS_Vatsalya_updated_16_06_2026.pdf' },
        { label: 'NPS Trust: NPS Vatsalya brochure (documents and how to open)', url: 'https://npstrust.org.in/sites/default/files/inline-files/NPSVatsalyaBrochureCombined.pdf' },
        { label: 'Upstox: PFRDA circular of 23 February 2026 on NPS Vatsalya asset allocation', url: 'https://upstox.com/news/personal-finance/latest-updates/nps-vatsalya-pfrda-grants-pension-funds-control-over-investments-data-access-and-allocation-flexibility/article-189881' },
        { label: 'TaxGuru: Finance Bill 2025 text on the deduction for NPS Vatsalya contributions', url: 'https://taxguru.in/?p=947649' },
        { label: 'Economic Times via Nexdigm: Budget 2026 kept the tax-free NPS lump sum at 60% (1 February 2026)', url: 'https://www.nexdigm.com/media/in-the-news/did-nps-subscriber-get-tax-deduction-on-additional-20-contribution-from-60-to-80/' },
        { label: 'National Savings Institute: Public Provident Fund rules', url: 'https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=55' },
        { label: 'Paisabazaar: PPF account for minors (combined ₹1.5 lakh limit)', url: 'https://www.paisabazaar.com/saving-schemes/ppf-account-for-minors/' },
        { label: 'Outlook Money: small savings rates for October to December 2026 (PPF 7.1%)', url: 'https://www.outlookmoney.com/retirement/pension/small-savings-rates-unchanged-ppf-at-710-per-cent-nsc-at-770-per-cent' },
      ]},
    ],
  },
  {
    id: 10,
    slug: 'sip-from-birth-to-18-what-the-data-shows',
    datePublished: '2026-11-12T12:00:00+05:30',
    dateModified: '2026-12-24T12:00:00+05:30',
    title: 'SIP from birth to 18: what 27 years of data shows',
    seoTitle: 'SIP from birth to 18: what 27 years of data shows | Nuberry',
    subtitle: 'We ran ₹1,000 a month for 18 years through every start month since July 1999, and compared the Nifty 50 with PPF and fixed deposits after costs, tax and inflation.',
    topic: 'Research',
    readingTime: '11 min',
    metaDescription: 'We ran ₹1,000 a month for 18 years through every start month since 1999. What the Nifty 50, PPF and FDs were worth at 18, after costs, tax and inflation.',
    waitlist: {
      title: 'Planning for your own child?',
      text: "Nuberry opens a mutual fund folio in your child's name and runs the SIP for you, with a plan for the years before they turn 18. Join the waitlist and we'll tell you the day it opens.",
    },
    dataset: {
      name: 'Eighteen-Year Monthly Investing in India: Rolling-Window Outcomes for the Nifty 50, PPF and Bank Deposits, 1999 to 2026 (Dataset and Code)',
      description: '₹1,000 invested on the first trading day of every month for 18, 15 and 10 years, for every start month since July 1999, valued for the Nifty 50 Total Return Index, PPF and bank fixed deposits before and after costs, tax and inflation. Includes the RBI deposit-rate and CPI series used and the analysis code.',
      doi: '10.5281/zenodo.24377908',
      license: 'https://creativecommons.org/licenses/by/4.0/',
      temporalCoverage: '1999-06/2026-11',
      keywords: ['systematic investment plan', 'household finance', 'India', 'Nifty 50', 'Public Provident Fund', 'fixed deposits', 'inflation', 'education savings'],
      files: ['/data/sip-18-study/nuberry-18-year-sip-windows.csv', '/data/sip-18-study/nuberry-15-year-sip-windows.csv', '/data/sip-18-study/nuberry-10-year-sip-windows.csv'],
    },
    body: [
      // AKSHAY: rewrite these three paragraphs in your own voice.
      { type: 'paragraph', text: "Over 18 years, a ₹1,000 monthly SIP in the Nifty 50 ended ahead of PPF and fixed deposits in all 113 periods we tested, after costs and tax. The ₹2,16,000 put in was worth ₹6,78,874 in the median period, against ₹4,69,428 in PPF. The gap was not always wide: in the worst period, the SIP finished only about ₹20,000 ahead of PPF. These are past results for an index. Past performance is not an indication of future returns." },
      { type: 'paragraph', text: "Every parent who starts saving for a child asks the same thing: what will this actually be worth when they turn 18? Calculators answer with one number built on one assumed rate. We wanted to see what really happened, across every possible start month, using only official data." },
      { type: 'paragraph', text: "So we took ₹1,000 a month for 18 years and ran it through 113 windows: one starting every month from July 1999 to November 2008, the full span the official Nifty 50 Total Return Index allows. We did the same for PPF and bank fixed deposits, then took off costs, tax and inflation. Four things stood out." },
      {
        type: 'key_facts', title: 'What the data shows',
        items: [
          '**Equity came out ahead every time, by very different margins.** After costs and tax, ₹2,16,000 put into the Nifty 50 was worth between ₹4,98,110 and ₹8,44,051 at 18. The median was ₹6,78,874.',
          '**The exit mattered more than the entry.** An SIP started in March 2002 was worth ₹7,09,974. One started a month later was worth ₹5,20,554, because its 18th year ended in the Covid crash of April 2020.',
          "**For most parents, an FD in their child's name lost buying power.** With interest taxed at 30%, all 113 FDs were worth less than the money put in once inflation is counted. At 20%, 96 of 113 were.",
          '**Official education inflation was about 5.5% a year, not 10%.** From January 2011 to September 2026, the CPI education index rose about as fast as prices overall. Private higher education is not measured separately and has likely risen faster.',
        ],
      },

      { type: 'heading', text: 'If your child is young today' },
      { type: 'paragraph', text: "None of these results will repeat exactly. What carries over is the pattern. If you are starting for a child born in the last few years, the data points to six things." },
      { type: 'step', title: 'Plan with the range, not one number', text: "₹1,000 a month ended anywhere between ₹4.98 lakh and ₹8.44 lakh after costs and tax. When you set a target, the lower end is the safer figure to plan around. Our [calculator](/calculator/) lets you try a more cautious assumed rate." },
      { type: 'step', title: "Don't wait for a better time to start", text: 'The start month barely changed the outcome, because the first instalments are small next to everything that follows. Waiting for a dip mostly costs you months of investing.' },
      { type: 'step', title: 'For the long stretch, the data favoured equity', text: 'In all 113 windows, a Nifty 50 SIP ended ahead of PPF and fixed deposits after costs and tax. In mutual fund terms, that is an equity fund such as a Nifty 50 index fund or a diversified equity fund. The margin varied a lot: in the worst window it finished only about ₹20,000 ahead of PPF. Equity is for money you will not need for many years.' },
      { type: 'step', title: 'From around 14 or 15, start moving to safer assets', text: "The biggest swings came from the last few months, when almost all the money is already invested. So don't leave it all in equity until the birthday. Over the final three or four years, move a part each year from equity funds into safer options such as debt mutual funds (liquid or short-duration funds) or fixed deposits. A fall near the end then hits less of the money, and many planners aim to have most of it out of equity by the time it's needed. While your child is a minor, FD interest and debt fund gains are taxed at your slab, a small price for not being caught by a crash." },
      { type: 'step', title: 'Check your tax slab before using an FD for all 18 years', text: "Interest on an FD in your child's name is taxed at the higher-earning parent's slab. At 20% or 30%, an 18-year FD usually lost buying power. FDs suit the last few years, not the whole stretch. For a steady, tax-free part of a child's savings, PPF held up better (for a daughter, also see [Sukanya Samriddhi](/blog/sukanya-samriddhi-vs-mutual-funds/))." },
      { type: 'step', title: "Name the education you're saving for", text: 'School-level costs rose about 5.5% a year. A private professional degree or study abroad has likely risen faster, so use a higher rate if that is the goal.' },
      { type: 'paragraph', text: 'This is general information drawn from past data, not a recommendation for your family. The rest of this article shows the numbers behind each point.' },

      { type: 'heading', text: 'How we measured it' },
      { type: 'paragraph', text: "Each window invests ₹1,000 on the first trading day of every month for 216 months, then values what has built up the month after the last instalment. We call that the child's 18th birthday. Every option gets the same money on the same dates." },
      { type: 'table', text: true, headers: ['Option', 'How it is valued'], rows: [
        ['Nifty 50 SIP', 'Nifty 50 Total Return Index (dividends reinvested), less 1% a year for fund costs. Tax at withdrawal: 12.5% on gains above ₹1.25 lakh'],
        ['PPF', 'The rate notified by the government for each period, credited each March. Tax-free'],
        ['Fixed deposit', "RBI's published rate for 1 to 3 year deposits at the five major banks, each financial year. Interest taxed each year at the parent's slab"],
        ['Inflation', "Labour Bureau CPI for Industrial Workers, the only official consumer price index that goes back to 1999"],
      ], caption: 'Full method, assumptions and sources are at the end of this article.' },
      { type: 'assume', title: 'Why an index, not a fund', text: "No fund has run for all 27 years at a cost every parent could get, and naming funds would turn research into a recommendation. The index shows what a low-cost, diversified equity SIP could have done. The 1% yearly cost is a stand-in for fund expenses; many index funds now cost less, many active funds more." },

      { type: 'heading', text: 'Did equity beat PPF and FDs over 18 years?' },
      { type: 'paragraph', text: "In every one of the 113 windows, yes. But the range is the real finding. The same ₹1,000 a month, put in with the same discipline, ended up worth anything from ₹4.98 lakh to ₹8.44 lakh depending only on when it started." },
      { type: 'sip_chart' },
      { type: 'table', headers: ['Value at 18 of ₹2,16,000 put in', 'Lowest', 'Median', 'Highest'], rows: [
        ['Nifty 50 SIP, after 1% cost and tax', '₹4,98,110', '₹6,78,874', '₹8,44,051'],
        ['PPF', '₹4,50,808', '₹4,69,428', '₹4,86,278'],
        ['Fixed deposit, before tax', '₹4,15,821', '₹4,36,988', '₹4,65,913'],
        ['Fixed deposit, after 30% tax', '₹3,37,325', '₹3,48,472', '₹3,65,112'],
      ], caption: '113 windows of ₹1,000 a month for 216 months, started July 1999 to November 2008. Past performance is not an indication of future returns.' },
      { type: 'paragraph', text: "PPF and FDs barely move from window to window. That steadiness is what they are for. Equity's lowest result is the one to look at closely: in the unluckiest window it finished only about ₹20,000 ahead of PPF. Over 18 years equity never fell behind, but it did not always win by much." },

      { type: 'heading', text: 'Why does the month you stop matter so much?' },
      { type: 'paragraph', text: "Look at the dip in the chart around 2002. An SIP started in March 2002 was valued in March 2020, just before markets fell. One started in April 2002 was valued in April 2020, near the bottom. One month apart, ₹1.89 lakh apart." },
      { type: 'table', headers: ['SIP started', 'Valued', 'Nifty 50 SIP, after 1% cost'], rows: [
        ['January 2002', 'January 2020', '₹8,00,351'],
        ['March 2002', 'March 2020', '₹7,09,974'],
        ['April 2002', 'April 2020', '₹5,20,554'],
        ['October 2002', 'October 2020', '₹6,56,701'],
      ], caption: 'Before tax at withdrawal. All windows put in ₹2,16,000.' },
      { type: 'paragraph', text: "By the last few years of an 18-year SIP, almost all the money is already invested, so a fall in the final year hits the whole corpus. A bad start month barely matters: the first instalments are small next to everything that comes after." },
      { type: 'paragraph', text: "This is why many planners move a child's corpus gradually into lower-risk funds over the three or four years before the money is needed, instead of waiting for the birthday. You can't choose when markets fall. You can choose not to need all the money on one date." },

      { type: 'heading', text: 'Did a fixed deposit keep up with inflation?' },
      { type: 'paragraph', text: "Before tax, just about. After tax, for most parents, no. Interest on an FD in a minor's name is added to the income of the parent who earns more and taxed at their slab ([how clubbing works](/blog/tax-on-investments-in-childs-name-clubbing/)). Over these windows inflation averaged about 6.75% a year, so the ₹2,16,000 put in was worth around ₹4,08,000 in the money of the 18th birthday." },
      { type: 'table', headers: ["Parent's tax slab", 'FDs that beat inflation', 'Median buying power at 18'], rows: [
        ['0%', '113 of 113', '1.09x'],
        ['10%', '75 of 113', '1.00x'],
        ['20%', '17 of 113', '0.93x'],
        ['30%', '0 of 113', '0.86x'],
      ], caption: 'Buying power: value at 18 divided by the instalments restated in money of the same month, using CPI for Industrial Workers. 1.00x means it exactly kept pace.' },
      { type: 'paragraph', text: "After inflation, the Nifty 50 SIP gave a median of 1.76 times the buying power put in, and PPF 1.15 times. In the worst equity window, the April 2002 one, it was 1.19 times. PPF is tax-free, which is why it holds up where a taxed FD doesn't." },
      { type: 'callout', title: 'What this does not mean', text: "An FD is not a bad product. It is the right place for money needed within a year or two, and for the last stretch before a goal. The finding is narrower: as the main 18-year savings for a child, an FD taxed at 20% or 30% has usually lost ground to prices." },

      { type: 'heading', text: 'How fast have education costs really risen?' },
      { type: 'paragraph', text: "Many child-planning calculators assume education costs rise 10% a year or more. The official measure says otherwise. From January 2011 to September 2026, RBI's CPI education index rose about 5.5% a year. The general index rose about 5.5% too. Our [state-by-state education study](/blog/education-inflation-india-by-state/) puts the all-India figure at about 5.0% a year, because it covers 2013 to 2025 and leaves out two years of higher inflation." },
      { type: 'table', headers: ['Period', 'CPI general, a year', 'CPI education, a year'], rows: [
        ['Jan 2011 to Jan 2016', '7.0%', '7.6%'],
        ['Jan 2016 to Jan 2021', '4.4%', '4.8%'],
        ['Jan 2021 to Jan 2026', '5.0%', '4.2%'],
        ['Jan 2011 to Sep 2026', '5.5%', '5.5%'],
      ], caption: 'RBI, CPI (Rural + Urban combined). The 2012=100 series is chained to the 2024=100 series at January 2025.' },
      { type: 'paragraph', text: "Treat this with care. The CPI education index measures what households across India spend on education: school fees, tuition, books and stationery, much of it at government and low-fee schools. It does not tell you what a private engineering degree, an MBA or a year abroad will cost. Those have very likely risen faster, and RBI only began publishing a separate higher-education index in 2025." },
      { type: 'paragraph', text: "The useful question is which education you are saving for. For school costs, 5% to 6% a year is closer to the record than 10%. For a private professional degree, plan for more. Our [calculator](/calculator/) lets you set your own rate." },

      { type: 'heading', text: 'Look up any start month' },
      { type: 'paragraph', text: "Pick a start month between July 1999 and November 2008, set the monthly amount and your tax slab, and see what each option was worth 18 years later. These are past results, not projections. If your child is young, use it to see how much the same monthly habit varied, and how much the final year mattered." },
      { type: 'sip_explorer', id: 'explore' },

      { type: 'heading', text: 'What this study can and cannot tell you' },
      { type: 'bullet_list', items: [
        '**It is one history.** The 113 windows overlap heavily and all come from one 27-year stretch of Indian markets. The next 18 years could look very different.',
        '**It is an index, not your fund.** Real funds differ in costs, holdings and timing, and a regular plan through a distributor costs more than a direct plan.',
        '**Tax is today\'s rules.** We applied current long-term capital gains tax at withdrawal for every window. After 18 the gain is the child\'s own income, so the real bill can be lower ([the tax side of turning 18](/blog/the-day-your-child-turns-18/)).',
        '**Inflation is CPI for Industrial Workers.** It is the only official index that reaches back to 1999. It tracks industrial worker households, not every family.',
      ]},

      {
        type: 'data_download', id: 'data', source: 'data:sip-18-study',
        title: 'Get the data',
        text: "Every window, every option, and the RBI series we used, as CSV files with a README on the method. Free to use with credit to Nuberry and a link to this page.",
        files: [
          { path: '/data/sip-18-study/nuberry-18-year-sip-windows.csv', label: '18-year windows (113 rows)', note: 'All four options, before and after tax, plus inflation' },
          { path: '/data/sip-18-study/nuberry-15-year-sip-windows.csv', label: '15-year windows (149 rows)', note: 'Same method over 15 years' },
          { path: '/data/sip-18-study/nuberry-10-year-sip-windows.csv', label: '10-year windows (209 rows)', note: 'Same method over 10 years' },
          { path: '/data/sip-18-study/rbi-five-major-banks-1-3y-deposit-rates.csv', label: 'FD rates used', note: 'RBI, five major banks, 1 to 3 year deposits' },
          { path: '/data/sip-18-study/rbi-cpi-combined-general-and-education-chained.csv', label: 'CPI general and education', note: 'RBI, January 2011 to September 2026' },
          { path: '/data/sip-18-study/README.txt', label: 'README and method', note: 'How every column was worked out' },
        ],
      },
      { type: 'callout', title: 'Cite this study', text: "Kumar, A. (2026). Eighteen-Year Monthly Investing in India: Rolling-Window Outcomes for the Nifty 50, PPF and Bank Deposits, 1999 to 2026 (Dataset and Code), version 1.0. Zenodo. [doi.org/10.5281/zenodo.24377908](https://doi.org/10.5281/zenodo.24377908). The archived copy holds the same data, the README and the analysis code, under a CC BY 4.0 licence. The working paper, with the full method, is on SSRN: [papers.ssrn.com/abstract=7730779](https://papers.ssrn.com/abstract=7730779)." },

      { type: 'heading', text: 'Method and sources' },
      { type: 'paragraph', text: "**Equity.** Official daily values of the Nifty 50 Total Return Index from 30 June 1999 to 11 November 2026. Units are bought at the first trading day's value each month and valued on the first trading day of the month after the 216th instalment. A 1% yearly cost is deducted monthly." },
      { type: 'paragraph', text: '**PPF.** Government-notified rates for each period, interest worked out monthly and credited each March.' },
      { type: 'paragraph', text: "**Fixed deposits.** RBI's rate for 1 to 3 year deposits at the five major banks, the midpoint of the published range as at end March, applied to that financial year and compounded quarterly. Months before April 2000 use the 2000-01 rate, where RBI's table starts." },
      { type: 'paragraph', text: "**Inflation.** Labour Bureau CPI for Industrial Workers, chained across its 1982, 2001 and 2016 base years with the Bureau's linking factors and interpolated monthly. The education comparison uses RBI's CPI combined index." },
      { type: 'sources', items: [
        { label: 'NSE Indices: Nifty 50 Total Return Index, historical data', url: 'https://www.niftyindices.com/reports/historical-data' },
        { label: 'RBI: Handbook of Statistics on the Indian Economy, table "Structure of Interest Rates"', url: 'https://www.rbi.org.in/' },
        { label: 'RBI: Database on Indian Economy, consumer price index', url: 'https://data.rbi.org.in/' },
        { label: 'Labour Bureau: Consumer Price Index for Industrial Workers', url: 'https://labourbureau.gov.in/' },
        { label: 'National Savings Institute: PPF interest rates', url: 'https://www.nsiindia.gov.in/' },
        { label: 'Nuberry: this study\'s data and code on Zenodo (DOI 10.5281/zenodo.24377908)', url: 'https://doi.org/10.5281/zenodo.24377908' },
        { label: 'SSRN: working paper, Eighteen-Year Monthly Investing in India (abstract 7730779)', url: 'https://papers.ssrn.com/abstract=7730779' },
      ]},

      { type: 'faq', items: [
        { q: 'What was ₹1,000 a month in a Nifty 50 SIP worth after 18 years?', a: 'Across 113 start months from July 1999 to November 2008, between ₹4,98,110 and ₹8,44,051 after a 1% yearly cost and tax at withdrawal, with a median of ₹6,78,874. ₹2,16,000 was put in each time. Past performance is not an indication of future returns.' },
        { q: 'Is an FD in my child\'s name a good way to save for 18 years?', a: "Interest on a minor's FD is taxed at the slab of the parent who earns more. In our data, with a 30% slab, every 18-year FD was worth less than the money put in once inflation was counted, and with a 20% slab most were. FDs suit money needed soon, not the main long-term saving." },
        { q: 'What education inflation should I assume?', a: "RBI's CPI education index rose about 5.5% a year from 2011 to 2026, the same as prices overall. That covers school-level spending across India. Private professional degrees and study abroad have likely risen faster, so plan for more if that is the goal." },
      ]},
    ],
  },
  {
    id: 9,
    slug: 'tax-on-investments-in-childs-name-clubbing',
    datePublished: '2026-11-06T12:00:00+05:30',
    title: "Tax on investments in your child's name: clubbing explained",
    seoTitle: "Tax on your child's investments: clubbing explained | Nuberry",
    subtitle: "Why a folio in your child's name saves no tax before 18, what changes after, and how the gains are reported. Checked against the Income-tax Act, 2025 as of November 2026.",
    topic: 'Tax',
    readingTime: '8 min',
    metaDescription: "How clubbing of a minor's income works under Section 99 of the Income-tax Act, 2025: whose return it goes in, the ₹1,500 exemption, and what changes at 18.",
    waitlist: {
      title: 'Building their corpus in their name?',
      text: "Nuberry opens a minor folio in your child's name and runs the SIP for you, and gives your child their own view of it. Join the waitlist and we'll tell you the day it opens.",
    },
    body: [
      // AKSHAY: rewrite these two paragraphs in your own voice.
      { type: 'paragraph', text: "Investing in your child's name saves no tax while they are a minor. Under Section 99 of the Income-tax Act, 2025, any income from their investments, including mutual fund gains and dividends, is added to the income of the parent who earns more and taxed as that parent's own, after a ₹1,500 a year exemption per child." },
      { type: 'paragraph', text: "The tax difference starts at 18. Gains your child takes after that are their own income, with their own basic exemption and their own ₹1.25 lakh a year exemption on equity gains. This page explains how clubbing works, runs one gain through both sides of the 18th birthday, and covers the cases parents ask about most: gifts, dividends, and the year they turn 18." },
      {
        type: 'key_facts', title: 'Key facts',
        items: [
          "**The rule:** all income of a minor child is clubbed with a parent's income ([Section 99, Income-tax Act, 2025](https://www.incometaxindia.gov.in/w/section-99-63), earlier Section 64(1A)).",
          '**Which parent:** the one whose total income is higher before clubbing. If the parents are separated or divorced, the parent who maintains the child.',
          '**Exemption:** ₹1,500 a year per child, under Schedule II read with Section 11 (earlier Section 10(32)).',
          "**Not clubbed:** income from the child's own work, skill or talent, and all income of a child with a disability specified in Section 154 (earlier 80U).",
          '**Tax rates:** clubbed income keeps its character. Equity fund gains are taxed at 20% or 12.5%, not at your slab, but share your single ₹1.25 lakh equity exemption.',
          "**From 18:** gains are taxed in your child's name. Money you give an adult child is not clubbed back with yours.",
        ],
      },

      { type: 'heading', text: 'What is clubbing of income?' },
      { type: 'paragraph', text: "Clubbing means adding someone else's income to yours for tax. The Income-tax Act does this in a few situations where income could otherwise be shifted to a family member with a lower tax bill. A minor child is the widest of them: almost everything a child under 18 earns is treated as a parent's income." },
      { type: 'paragraph', text: "It doesn't matter where the money came from. Your savings, a grandparent's gift, cash from a naming ceremony: once it is invested in your child's name, the income it produces is clubbed. The child still owns the investment. Only the tax on its income moves to you." },

      { type: 'heading', text: "Whose income is your child's income added to?" },
      { type: 'paragraph', text: 'Section 99 sets the order, and there is no choice in it.' },
      { type: 'table', text: true, headers: ['Situation', "Child's income is added to"], rows: [
        ['Parents married', 'The parent whose total income, before adding the child\'s, is higher'],
        ['Parents separated or divorced', 'The parent who maintains the child during the year'],
        ['In later years', 'The same parent, unless the assessing officer decides otherwise after hearing the other parent'],
      ], caption: 'Source: Section 99(5)(b), Income-tax Act, 2025.' },
      { type: 'paragraph', text: "So if one parent earns ₹18 lakh and the other ₹9 lakh, the child's income goes into the ₹18 lakh parent's return, whoever opened the folio and whoever pays the SIP." },

      { type: 'heading', text: "What isn't clubbed?" },
      { type: 'bullet_list', items: [
        "**₹1,500 a year per child.** That much of each child's clubbed income is exempt. On a mutual fund it covers very little.",
        "**Income from the child's own work or talent.** Money a child earns acting, modelling, performing, coding or from a skill they apply is taxed as their own, in their name.",
        '**A child with a specified disability.** If the child has a disability of the kind listed in Section 154 (earlier 80U), none of their income is clubbed.',
      ]},
      { type: 'paragraph', text: "Investment income from money you or anyone else gave the child doesn't fall under any of these. That is the case for almost every minor folio." },

      { type: 'heading', text: 'How are clubbed mutual fund gains taxed?' },
      { type: 'paragraph', text: "Clubbed income keeps the character it had in the child's hands. A common mistake is to assume it all gets added to your salary and taxed at your slab. For equity funds it doesn't." },
      { type: 'table', text: true, headers: ['Income in the child\'s folio', 'How it is taxed in your return'], rows: [
        ['Equity fund units held 12 months or less', '20% (Section 196, earlier 111A)'],
        ['Equity fund units held longer than 12 months', '12.5% on gains above ₹1.25 lakh a year (Section 198, earlier 112A). The ₹1.25 lakh is shared with your own equity gains'],
        ['Debt fund units bought on or after 1 April 2023', 'Your slab rate, however long they were held'],
        ['Dividends (IDCW option)', 'Your slab rate, in the year they are paid'],
      ], caption: 'Rates for tax year 2026-27, before surcharge and 4% cess. Tax rules change; confirm with a tax professional before acting.' },
      { type: 'paragraph', text: "The cost of clubbing on equity funds isn't a higher rate. It's the exemption. You get one ₹1.25 lakh a year for equity gains, and your child's clubbed gains use it up alongside your own. Most parents with a long-running SIP never redeem before 18, so the bigger day-to-day exposure is dividends: a fund on the IDCW option pays out every year, and every payout is clubbed at your slab. The growth option pays nothing out until you redeem." },

      { type: 'heading', text: 'What does clubbing cost on a real gain?' },
      { type: 'paragraph', text: "Take one gain and move it across the 18th birthday. Your child's equity fund has ₹2 lakh of long-term gains. The higher-earning parent earns ₹18 lakh and has ₹50,000 of their own equity gains in the same year." },
      { type: 'table', headers: ['', 'Redeemed at 14 (clubbed)', 'Redeemed after 18 (child\'s own)'], rows: [
        ['Equity gain from the child\'s folio', '₹2,00,000', '₹2,00,000'],
        ['Less: ₹1,500 minor exemption', '₹1,500', 'Not applicable'],
        ['Equity gains in the return it lands in', '₹2,48,500 (with the parent\'s ₹50,000)', '₹2,00,000'],
        ['Less: ₹1.25 lakh equity exemption', '₹1,25,000 (one, shared)', '₹1,25,000 (the child\'s own)'],
        ['Less: unused basic exemption', 'None (the parent\'s salary uses it)', '₹75,000 (the child has no other income)'],
        ['Taxable at 12.5%', '₹1,23,500', '₹0'],
        ['Tax before cess', '₹15,438', '₹0'],
      ], caption: 'Tax year 2026-27, new tax regime. The same gain, taken on either side of the 18th birthday.' },
      { type: 'assume', title: 'How these are worked out', text: "Equity fund units held longer than 12 months, taxed at 12.5% on gains above ₹1.25 lakh under Section 198. A resident with income below the basic exemption limit (₹4 lakh under the new regime) can set the unused part against these gains, which is why the adult child pays nothing here. The ₹1,500 exemption is applied to the child's clubbed income. Cess of 4% is left out. Figures are illustrative; your own position depends on your income and your other gains." },
      { type: 'paragraph', text: "Before 18, the gain pays ₹15,438. After 18, with no other income, the same gain pays nothing. That gap is the whole tax argument for investing in a child's name, and it only appears if you leave the money alone until they are adults." },
      { type: 'paragraph', text: "It gets bigger with time. An adult child with little other income can take up to ₹5.25 lakh of long-term equity gains a year without tax (₹1.25 lakh exemption plus ₹4 lakh of unused basic exemption), so a large corpus withdrawn over a few years after 18 can pay very little. Try your own numbers in the [tax calculator](/tax-calculator/), which assumes the whole corpus is redeemed after 18." },

      { type: 'heading', text: 'What happens in the year your child turns 18?' },
      { type: 'paragraph', text: "Clubbing covers income of a minor. Income that arises before the 18th birthday is clubbed with the parent's; income that arises after it is the child's own, even in the same tax year. For a mutual fund, the gain arises when units are redeemed, so the date of the redemption decides whose return it goes in, not the date the units were bought." },
      { type: 'paragraph', text: "Two practical points. First, the folio is frozen from the 18th birthday until its status is changed from minor to major, so a redemption after 18 has to wait for that change. Second, your child now files their own return if their income needs one, and needs a PAN and their own KYC anyway for the status change. More on that day in [The day your child turns 18](/blog/the-day-your-child-turns-18/)." },
      { type: 'paragraph', text: "Clubbing also changes how a fixed deposit compares. FD interest in your child's name is taxed at your slab every year until 18. In our [18-year SIP study](/blog/sip-from-birth-to-18-what-the-data-shows/), with interest taxed at 30%, all 113 FDs were worth less than the money put in once inflation was counted." },
      { type: 'paragraph', text: 'Money you give your child after they turn 18 is not clubbed back with your income. Gifts from parents and other relatives are not taxed as income in the hands of the person receiving them, and the clubbing rule for children only applies to minors.' },

      { type: 'heading', text: 'How do you report clubbed income?' },
      { type: 'step', number: 1, title: "Work out the child's income for the year", text: "Gains on any redemptions or switches, and any dividends. Your fund house's capital gains statement, issued in the child's name, has the figures." },
      { type: 'step', number: 2, title: 'Decide which parent it goes to', text: 'The parent with the higher total income before clubbing, and the same parent in later years. Do this once and keep it consistent.' },
      { type: 'step', number: 3, title: 'Report it in that parent\'s return', text: "Show it under the schedule for income of specified persons (Schedule SPI in recent ITR forms), and include the capital gains in the capital gains schedule. Capital gains mean an ITR form that allows them, not ITR-1. Claim the ₹1,500 exemption per child." },
      { type: 'step', number: 4, title: 'Keep the records', text: "Keep the capital gains statements and contract notes in the child's name. Your child will need the cost history when they redeem as an adult." },
      { type: 'paragraph', text: 'Return forms for tax years under the Income-tax Act, 2025 may label these schedules differently. Check the current form, or ask a tax professional, before you file.' },

      // AKSHAY: this section is where your own view goes. Rewrite it in your voice.
      { type: 'heading', text: 'What most guides get wrong' },
      { type: 'subheading', text: "\"Invest in your child's name to save tax\"" },
      { type: 'paragraph', text: "Not before 18. Every rupee of income is clubbed back into your return, minus ₹1,500. The saving is real, but it belongs to the years after 18, and only if the money is still invested then. If you plan to redeem for school fees at 15, there is no tax reason to hold it in the child's name." },
      { type: 'subheading', text: '"Clubbed income is taxed at your slab"' },
      { type: 'paragraph', text: "Only some of it. Dividends and post-2023 debt fund gains are. Equity fund gains keep their own rates, 20% and 12.5%. The real cost on equity is that your child's gains share your one ₹1.25 lakh exemption." },
      { type: 'subheading', text: '"Money from grandparents isn\'t clubbed"' },
      { type: 'paragraph', text: "It is. Clubbing follows the child, not the source of the money. A gift from a grandparent isn't taxed when it is given, but the income it earns in the child's name is added to a parent's return like any other." },

      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'faq', items: [
        { q: "Is my child's mutual fund income clubbed with mine?", a: "Yes, while your child is under 18. Under Section 99 of the Income-tax Act, 2025, it is added to the income of the parent whose total income is higher, after a ₹1,500 a year exemption per child. Income from the child's own work or talent, and the income of a child with a specified disability, is not clubbed." },
        { q: "Does investing in my child's name save tax?", a: "Not while they are a minor, because their income is clubbed with yours. It can after 18, when gains are taxed in your child's name with their own basic exemption and their own ₹1.25 lakh a year exemption on equity gains." },
        { q: 'Is clubbed income taxed at my slab rate?', a: 'Dividends and gains on debt funds bought from April 2023 are. Equity fund gains keep their capital gains rates: 20% if held 12 months or less, 12.5% above ₹1.25 lakh a year if held longer. That ₹1.25 lakh is shared with your own equity gains.' },
        { q: 'What is the ₹1,500 exemption for a minor child?', a: "Up to ₹1,500 of each child's clubbed income a year is exempt, under Schedule II read with Section 11 of the Income-tax Act, 2025 (earlier Section 10(32)). It is claimed by the parent whose return the income goes in." },
        { q: "What happens to clubbing when my child turns 18?", a: "It stops for income that arises after their 18th birthday, even in the same tax year. A mutual fund gain arises when units are redeemed, so units bought while they were a minor and redeemed after 18 are taxed in your child's name." },
        { q: 'Are gifts to my child taxed?', a: "Money from parents and other relatives is not taxed as income when it is received. But once it is invested in a minor's name, the income it earns is clubbed with a parent's income until the child turns 18." },
      ]},
      { type: 'paragraph', text: 'For the rest of the picture (documents, bank accounts, fund types and the 18th birthday), read [Mutual funds for your child: the complete guide](/blog/mutual-funds-for-your-child/).' },

      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { label: 'Income Tax Department: Section 99, Income-tax Act, 2025 (clubbing, including a minor child\'s income)', url: 'https://www.incometaxindia.gov.in/w/section-99-63' },
        { label: 'Clubbing of income under the Income-tax Act, 2025 (Sections 97 to 101), with the old-to-new section map', url: 'https://drspv.in/knowledge-bank/income-tax/ch-17-clubbing-income-sec60-65/' },
        { label: 'Income Tax Department: Determination of tax in certain special cases (Sections 196 and 198, equity capital gains rates)', url: 'https://www.incometaxindia.gov.in/w/determination-of-tax-in-certain-special-cases' },
        { label: 'Income Tax Department: Section 156, Income-tax Act, 2025 (rebate of income-tax for resident individuals)', url: 'https://www.incometaxindia.gov.in/w/section-156-88' },
        { label: 'ICICI Prudential Mutual Fund: Tax reckoner 2025-26 (specified mutual funds and equity rates)', url: 'https://www.icicipruamc.com/blob/knowledgecentre/tax_reckoner/Tax_Reckoner_2025_26.pdf' },
      ]},
    ],
  },
  {
    id: 7,
    slug: 'mutual-funds-for-your-child',
    datePublished: '2026-11-03T18:00:00+05:30',
    dateModified: '2026-12-07T10:00:00+05:30',
    title: 'Mutual funds for your child: the complete guide for Indian parents',
    seoTitle: 'Mutual funds for your child: the complete guide | Nuberry',
    subtitle: 'Who can open a minor folio, what it needs, who pays, how it is taxed, and what changes at 18. Checked against SEBI, AMFI and income tax rules as of November 2026.',
    topic: 'Complete guide',
    readingTime: '12 min',
    metaDescription: "How a mutual fund for a minor works in India: who can open one, documents, whose bank account pays, tax and clubbing, and what changes when your child turns 18.",
    waitlist: {
      title: 'Want this done for you, in your child\'s name?',
      text: 'Nuberry opens minor folios and runs the SIP for you, and gives your child their own view of it. Join the waitlist and we\'ll tell you the day it opens.',
    },
    body: [
      { type: 'paragraph', text: "Yes, you can invest in a mutual fund in your child's name in India. The child is the only holder of the folio, you run it as their guardian until they turn 18, and since June 2023 you can pay for it from your own bank account." },
      { type: 'paragraph', text: "That's the short answer. The rest of this guide covers what most parents only find out halfway through: the paperwork, where money can come back to, how the tax actually works, and the day the folio freezes on your child's 18th birthday. I went through all of it for my daughter. This is what I wish one page had told me." },
      {
        type: 'key_facts', title: 'Key facts',
        items: [
          '**Sole holder:** the child is the only holder. No joint holders are allowed on a minor folio.',
          '**Guardian:** a parent (natural guardian) or a court-appointed guardian runs the folio until the child turns 18.',
          "**Paying in:** from the child's account, your account, or a joint account of the two ([SEBI, May 2023](https://www.sebi.gov.in/legal/circulars/may-2023/investment-in-units-of-mutual-funds-in-the-name-of-minor-through-guardian_71148.html)).",
          "**Paying out:** redemptions go only to the child's own verified bank account, which can be held jointly with you.",
          "**Tax:** until 18, the child's gains are added to the income of the parent who earns more (Section 99 of the Income-tax Act, 2025, earlier Section 64(1A)).",
          '**At 18:** SIPs stop and the folio is frozen until the status is changed from minor to major.',
        ],
      },

      { type: 'heading', text: 'Can a minor invest in mutual funds in India?' },
      { type: 'paragraph', text: 'Yes. Any child under 18 can hold mutual fund units, from the day they are born. A minor mutual fund account works like any other folio, with one difference: the child owns the units, but a guardian makes every decision and signs every form until the child becomes a major.' },
      { type: 'paragraph', text: "This is not a special product. It's the same equity, hybrid and debt funds adults invest in, registered in a different name. Any fund house will open one, directly or through a distributor." },

      { type: 'heading', text: 'Who can open a minor folio, and who controls it?' },
      { type: 'paragraph', text: "Only a guardian can open it. That's either a natural guardian (the child's mother or father) or a guardian appointed by a court. Grandparents, uncles and family friends can't open a folio in the child's name unless a court has appointed them." },
      { type: 'bullet_list', items: [
        '**The child is the first and only holder.** You cannot add yourself as a joint holder, and you cannot add the child as a joint holder on your folio.',
        '**The guardian operates it.** You choose the funds, start and stop SIPs, and sign redemption requests.',
        "**The money is the child's.** Even though you run it, it is legally their asset. Treat it that way: this is not a savings pot you can borrow from.",
      ]},

      { type: 'heading', text: 'What documents do you need to open one?' },
      { type: 'paragraph', text: 'Less than most parents expect. Your child does not need a PAN or their own KYC to open the folio. You need:' },
      { type: 'bullet_list', items: [
        "**Proof of the child's date of birth:** a birth certificate, passport or school certificate.",
        '**Proof of your relationship to the child:** usually the same birth certificate or passport, since it names the parents. A court-appointed guardian needs the court order.',
        '**Your own KYC:** your PAN and completed mutual fund KYC. If you already invest in mutual funds, this is probably done.',
        '**A bank account for SIP payments:** yours, the child\'s, or a joint one.',
      ]},
      { type: 'paragraph', text: 'Some fund houses ask for slightly different paperwork, so check their form before you start. The step-by-step version, with where people get stuck, is in [How to open a mutual fund in your child\'s name](/blog/how-to-open-minor-mutual-fund/).' },

      { type: 'heading', text: 'Whose bank account pays in, and where does the money come back?' },
      { type: 'paragraph', text: "This is the rule that trips people up, because it isn't symmetrical. Until June 2023, you had to pay from the child's own bank account. SEBI relaxed that, but only for money going in." },
      { type: 'table', text: true, headers: ['Money', 'Which bank account'], rows: [
        ['SIPs and lump sums going in', "The child's account, the parent or guardian's account, or a joint account of the child and the parent"],
        ['Redemptions coming out', "Only the child's own verified bank account (it can be held jointly with the parent)"],
      ], caption: 'Source: SEBI circular SEBI/HO/IMD/POD-II/CIR/P/2023/0069, 12 May 2023, in force from 15 June 2023.' },
      { type: 'paragraph', text: "In practice: you can start today with no account in your child's name. But open one well before you need to take money out, because the fund house must verify it first, and a redemption can't be paid to you." },

      { type: 'heading', text: 'How do you open one?' },
      { type: 'step', number: 1, title: 'Finish your own KYC', text: 'Check your status on any KRA website. If it is not done, online KYC with PAN and Aadhaar takes about fifteen minutes.' },
      { type: 'step', number: 2, title: 'Choose where to invest', text: 'Directly with each fund house (a separate login for each), or through an AMFI-registered distributor or platform that handles minor folios across fund houses.' },
      { type: 'step', number: 3, title: 'Open the folio in the child\'s name', text: "Select the minor option, enter the child's name and date of birth, state your relationship, and upload the date-of-birth and relationship proof." },
      { type: 'step', number: 4, title: 'Set up the SIP', text: 'Pick the amount, the date and the paying bank account, and approve the mandate. It then runs every month on its own.' },
      { type: 'step', number: 5, title: 'Add the child\'s bank account later', text: 'Register and verify an account in the child\'s name (alone or joint with you) before you ever need to redeem.' },

      { type: 'heading', text: 'What kind of fund do parents usually use?' },
      { type: 'paragraph', text: "This guide doesn't recommend schemes. What it can do is explain how fund categories line up with time, because the time to your goal matters more than anything else." },
      { type: 'table', text: true, headers: ['Time to the goal', 'Categories parents commonly look at', 'Why'], rows: [
        ['10 years or more', 'Equity: index funds, flexi cap, large and mid cap', 'Long enough to sit through market falls, which equity funds do have'],
        ['5 to 10 years', 'Hybrid funds, or equity moving gradually towards debt', 'Less swing in value as the date gets closer'],
        ['Under 5 years', 'Debt funds and other lower-risk options', 'Protecting what has been built matters more than adding to it'],
      ]},
      { type: 'paragraph', text: "What about funds with \"children's\" in the name? In February 2026 SEBI discontinued the solution-oriented category, which included children's funds, and introduced life cycle funds with a target year. It later let fund houses keep some children's funds ([Upstox, May 2026](https://upstox.com/learning-center/mutual-funds/your-child-s-mutual-fund-has-changed/article-1629/)). Any fund can be held in a minor folio, so a label isn't required. If you hold one, check its current status with the fund house." },

      { type: 'heading', text: 'What could a monthly SIP add up to?' },
      { type: 'paragraph', text: '₹5,000 a month, started when your child is 2 and kept going until they turn 18. That is 192 instalments and ₹9.6 lakh paid in. Here is the same SIP at three assumed returns, and what starting five years later looks like.' },
      { type: 'table', headers: ['Assumed return a year', 'Age 2 to 18 (₹9.6 lakh paid in)', 'Age 7 to 18 (₹6.6 lakh paid in)'], rows: [
        ['8%', '₹19.5 lakh', '₹10.6 lakh'],
        ['10%', '₹23.7 lakh', '₹12.0 lakh'],
        ['12%', '₹29.1 lakh', '₹13.7 lakh'],
      ], caption: 'Value at 18 of ₹5,000 a month.' },
      { type: 'assume', title: 'How these are worked out', text: 'Monthly SIP paid at the start of each month, returns compounded monthly at the stated annual rate, before tax and fund expenses. These rates are assumptions, not promises. Equity funds have returned more and less than this over long periods, and can lose money. Figures are illustrative only. Try your own numbers in the [SIP calculator](/calculator/).' },
      { type: 'paragraph', text: 'The right-hand column is the one to look at. Five fewer years of the same ₹5,000 means ₹3 lakh less paid in, but between ₹8.9 lakh and ₹15.4 lakh less at 18, depending on the rate. The last years of compounding do the most work, and you only get them by starting early.' },
      { type: 'paragraph', text: "These are assumed rates. For what actually happened, our [18-year SIP study](/blog/sip-from-birth-to-18-what-the-data-shows/) ran ₹1,000 a month into the Nifty 50 from every start month since July 1999. After costs and tax, the ₹2,16,000 put in was worth between ₹4.98 lakh and ₹8.44 lakh at 18, depending mostly on how the market stood in the final months." },

      { type: 'heading', text: 'Common reasons parents wait' },
      { type: 'subheading', text: '"A fixed deposit will be enough"' },
      { type: 'paragraph', text: "An FD feels safe, but tax and inflation take most of what it earns. In our [18-year SIP study](/blog/sip-from-birth-to-18-what-the-data-shows/), with interest taxed at 30%, every one of 113 FDs was worth less than the money put in once inflation was counted. At 20%, 96 of 113 were." },
      { type: 'subheading', text: '"They\'re too young, we\'ll start later"' },
      { type: 'paragraph', text: "Starting later costs far more than the instalments you skip. In the table above, five fewer years of ₹5,000 a month means ₹3 lakh less paid in but ₹8.9 lakh to ₹15.4 lakh less at 18. Even ₹500 a month started early gives the last, largest years of compounding something to work on." },
      { type: 'subheading', text: '"Mutual funds are too risky"' },
      { type: 'paragraph', text: "Equity funds can and do fall, sometimes sharply, so they suit money you won't need for many years. Over 18-year stretches since 1999, a Nifty 50 SIP finished ahead of PPF and fixed deposits in all 113 windows of our study, though by very different margins. Past performance does not guarantee future results, which is why many parents move to safer options in the last few years before the goal." },
      { type: 'subheading', text: '"I don\'t understand it well enough yet"' },
      { type: 'paragraph', text: "The basics fit on this page: who opens the folio, which bank account pays, how it is taxed and what changes at 18. You can start small and learn as the SIP runs." },

      { type: 'heading', text: "How is a mutual fund in your child's name taxed?" },
      { type: 'paragraph', text: "Until your child turns 18, their investment income is treated as yours. This is called clubbing, and it's the part most articles get wrong or leave out." },
      { type: 'bullet_list', items: [
        "**Whose return it goes in:** the child's capital gains and dividends are added to the income of the parent whose total income is higher (Section 99 of the Income-tax Act, 2025, which replaced Section 64(1A) from 1 April 2026). They keep their character: equity gains are taxed at the capital gains rates below, and they share that parent's single ₹1.25 lakh equity exemption. Dividends and debt fund gains are taxed at that parent's slab rate.",
        '**A small exemption:** ₹1,500 a year per child is exempt from clubbing.',
        "**Exceptions:** income a child earns from their own work, skill or talent is not clubbed, and nor is the income of a child with a specified disability.",
        '**In the year they turn 18:** income up to their birthday is clubbed; after that it is taxed in their own name.',
      ]},
      { type: 'paragraph', text: 'The capital gains rates themselves are the same as for adults. Budget 2026 did not change them.' },
      { type: 'table', text: true, headers: ['Fund type', 'Held 12 months or less', 'Held longer than 12 months'], rows: [
        ['Equity funds (65% or more in Indian equity)', '20%', '12.5% on gains above ₹1.25 lakh a year'],
        ['Debt funds bought on or after 1 April 2023', 'Your slab rate', 'Your slab rate'],
      ], caption: 'Rates for FY 2026-27, before surcharge and cess. Tax rules change; confirm with a tax professional before acting.' },
      { type: 'paragraph', text: 'Worked examples, the year they turn 18, and how to report clubbed income are in [Tax on investments in your child\'s name: clubbing explained](/blog/tax-on-investments-in-childs-name-clubbing/). To see what redeeming after 18 means with your own numbers, use the [tax calculator](/tax-calculator/).' },

      { type: 'heading', text: 'What happens when your child turns 18?' },
      { type: 'paragraph', text: 'The folio does not quietly carry on. On the 18th birthday:' },
      { type: 'bullet_list', items: [
        'Every SIP, STP and SWP on the folio stops, even if the mandate was set up to run longer.',
        'You can no longer transact on it as guardian, and no new transactions are allowed until the status changes.',
        'Dividend payouts, if any, continue to the registered bank account.',
      ]},
      { type: 'paragraph', text: 'To unfreeze it, your child, now an adult, needs a PAN, their own KYC and a bank account in their own name. They then submit a change of status form (often called the MAM form) with a cancelled cheque, a nomination form and fresh SIP mandates if they want to continue. Fund houses send a notice before the birthday, but start on the PAN and KYC a few months ahead. More on that day in [The day your child turns 18](/blog/the-day-your-child-turns-18/).' },
      { type: 'paragraph', text: 'After this, the money is fully theirs. You no longer have any say in what they do with it. For most parents that is the point, but it is worth deciding early how and when you will talk to your child about it.' },

      { type: 'heading', text: 'Which investment is right for your child?' },
      { type: 'paragraph', text: "No single one. Each option does a different job: some give a fixed, tax-free rate and lock the money away, others are market-linked and stay flexible. The useful question is not which is best, but which job you need done, and by when." },
      { type: 'table', text: true, headers: ['Option', 'Return', 'When the money can come out', 'Tax on what you get back', 'The job it does'], rows: [
        ["Equity mutual fund in your child's name", 'Market-linked. No fixed rate, and can fall', 'Any time (ELSS: after 3 years)', "Capital gains tax, clubbed with a parent's income until 18", 'Long goals, 10 years or more, where the money must stay flexible'],
        ['Sukanya Samriddhi (girls under 10)', '8.2% a year (Oct to Dec 2026), reset every quarter', 'Up to 50% for her education from 18 or after Class 10; matures 21 years after opening', 'Tax-free', 'A fixed, tax-free part of a daughter\'s education fund'],
        ['PPF in your child\'s name', '7.1% a year (Oct to Dec 2026), reset every quarter', 'Loan from year 3, partial withdrawal from year 7; matures after 15 full financial years', 'Tax-free', 'A fixed, tax-free part for a child of any age'],
        ['NPS Vatsalya', 'Market-linked. No fixed rate, and can fall', 'Little before 18, and only for set reasons; rules on cash and annuity from 18', 'Depends on how it is taken out; see the page', 'Money meant to stay invested for decades, past 18'],
        ['Child insurance plan', 'Traditional: about 4 to 6% a year. ULIP: market-linked, after insurance charges', 'Costly to leave early; ULIPs locked for 5 years', 'Tax-free only within premium limits', 'Life cover on the parent, bundled with saving'],
      ], caption: 'Rates from the National Savings Institute for October to December 2026. Each option has its own page below, with the full rules and sources.' },
      { type: 'paragraph', text: "Many parents use two of these together. A fixed-rate option holds the part of the goal that must be there at a known size, whatever markets do. An equity fund in the child's name holds the part that has time to ride out bad years. How to split it depends on your income, your tax regime, your child's age and what you already hold, so this guide doesn't give a ratio." },
      { type: 'paragraph', text: "If you are saving for college, start with a realistic cost figure: [how fast education costs rose in your state](/blog/education-inflation-india-by-state/). Each comparison puts one option next to a mutual fund, with today's rules:" },
      { type: 'bullet_list', items: [
        "[Sukanya Samriddhi vs mutual funds](/blog/sukanya-samriddhi-vs-mutual-funds/): for daughters under 10, a tax-free government rate, with most of the money locked until 21.",
        "[PPF for your child](/blog/ppf-account-for-minor/): a tax-free government rate for a child of any age, with a 15-year lock-in and a deposit limit you share with your own PPF.",
        "[NPS Vatsalya for your child](/blog/nps-vatsalya-for-your-child/): a market-linked pension account, with rules on what can come out at 18.",
        "[Child insurance plans vs mutual funds](/blog/child-plans-vs-mutual-funds/): what a child plan's charges and lock-in cost you, and when a term plan plus a SIP does both jobs better.",
      ]},

      { type: 'heading', text: 'Can you invest for a newborn baby?' },
      { type: 'paragraph', text: "Yes, from the first weeks. A newborn can hold a mutual fund folio, and the paperwork is the same as for an older child: the birth certificate, which proves both the date of birth and that you are the parent, and your own KYC. Your baby doesn't need a PAN, and you can pay from your own bank account." },
      { type: 'bullet_list', items: [
        "**Time is the biggest advantage.** A SIP started at birth gets 18 years of compounding. In the table above, starting at 2 instead of 7 made a gap of ₹8.9 lakh to ₹15.4 lakh at 18 on the same ₹5,000 a month.",
        "**Sukanya Samriddhi, for a daughter:** it can be opened any time before she turns 10. Opened at birth, deposits run for 15 years and the account matures when she is 21.",
        "**PPF opened at birth matures early,** around 16, because it runs for 15 full financial years. The [PPF page](/blog/ppf-account-for-minor/) shows how the opening date moves the maturity date.",
        "**Gifts from family:** cash given for the baby can go into your account or the baby's, and be invested from there. The gains on it are still clubbed with your income until 18.",
      ]},
      { type: 'paragraph', text: "One thing to do early: when you get the birth certificate, check that your name is spelt on it exactly as on your PAN and Aadhaar. The certificate is your proof of relationship, so a mismatch can mean extra paperwork when you open the folio." },

      { type: 'heading', text: 'What most guides get wrong' },
      { type: 'subheading', text: "\"Invest in your child's name to save tax\"" },
      { type: 'paragraph', text: "Not while they're a minor. Clubbing puts the gains straight back into your return, so there is no tax saving before 18. Worse, if you redeem during those years, the child's gains share your single ₹1.25 lakh equity exemption with your own investments. The tax case only starts at 18, when your child files in their own name with their own exemption every year. A corpus built over 16 years can often be withdrawn gradually after 18 with much less tax than if it sat in your name. That is a real benefit, but it is a reason to plan the exit, not a reason to invest." },
      { type: 'subheading', text: '"First, open a bank account for your child"' },
      { type: 'paragraph', text: "Older guides still say this. Since June 2023 you can start without one and pay from your own account. You only need the child's account for money coming out, so the honest advice is: start now, open the account before you need it." },
      { type: 'subheading', text: '"Earmarking your own fund is the same thing"' },
      { type: 'paragraph', text: "It isn't. Money you've labelled as the child's but kept in your name is money you can, and usually will, dip into. I did, for a car. A folio in the child's name makes every withdrawal a deliberate step paid into their account, which is exactly why it survives 18 years." },

      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'faq', items: [
        { q: 'Can a minor invest in mutual funds?', a: 'Yes. Any child under 18 can hold mutual fund units, from birth. The child owns the units in a folio in their own name, and a parent or legal guardian runs it and signs every form until the child turns 18.' },
        { q: 'What is the best investment for a child in India?', a: "There is no single best one. Sukanya Samriddhi (for girls under 10) and PPF give a fixed, tax-free rate with long lock-ins. An equity mutual fund in the child's name is market-linked, can fall, is taxed, and stays flexible. NPS Vatsalya is built for money that stays invested past 18. Many parents combine a fixed-rate option with an equity fund." },
        { q: 'Can I invest in a mutual fund for a newborn baby?', a: "Yes. You open the folio in the baby's name as guardian, with the birth certificate and your own KYC. The baby doesn't need a PAN, and you can pay from your own bank account." },
        { q: 'Does my child need a PAN to invest in mutual funds?', a: "Not to open the folio. The guardian's PAN and KYC are used. Your child needs their own PAN and KYC when they turn 18, to change the folio's status from minor to major." },
        { q: 'Can I invest from my own bank account?', a: "Yes. Since 15 June 2023, investments in a minor's name can be paid from the parent's or guardian's account, the child's account, or a joint account. Redemptions are paid only to the child's verified account." },
        { q: 'Can grandparents invest in a mutual fund for a grandchild?', a: "They can't open a folio in the child's name unless a court has appointed them guardian. A parent opens it as guardian. The payment rules allow money from the parent or guardian's account, the child's account, or their joint account, so check with the fund house before money comes from anyone else's account." },
        { q: 'Can a minor mutual fund account have a joint holder?', a: 'No. The child must be the sole holder. The guardian operates the folio but is not a joint holder.' },
        { q: 'Who pays tax on mutual fund gains in a child\'s name?', a: "Until 18, the parent with the higher income, because the child's income is clubbed with theirs, after a ₹1,500 a year exemption per child. From 18, the child pays tax on their own income." },
        { q: 'What happens to the SIP when my child turns 18?', a: 'It stops on their 18th birthday and the folio is frozen until the status is changed to major with the new adult\'s PAN, KYC and bank account. They can then register fresh SIPs.' },
      ]},

      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { label: 'SEBI: Investment in units of mutual funds in the name of minor through guardian (12 May 2023)', url: 'https://www.sebi.gov.in/legal/circulars/may-2023/investment-in-units-of-mutual-funds-in-the-name-of-minor-through-guardian_71148.html' },
        { label: 'SEBI: Investment in the name of minor through guardian and transmission of units (24 December 2019)', url: 'https://www.sebi.gov.in/legal/circulars/dec-2019/circular-on-investment-in-units-of-mutual-funds-in-the-name-of-minor-through-guardian-and-ease-of-process-for-transmission-of-units_45457.html' },
        { label: 'AMFI: Updated guidelines on minor accounts and change of status from minor to major (Best Practices Circular 86, 16 July 2020)', url: 'https://www.amfiindia.com/Themes/Theme1/downloads/circulars/SEBI/CU116-AMFI%20BP%20cir%20No.%2086-16-Jul-2020-%20Updated%20Guidelines%20reg.%20Minors%20Account%20and%20change%20of%20status%20from%20Minor%20to%20Major.pdf' },
        { label: 'Mutual Funds Sahi Hai (AMFI): Changing investor status from minor to major', url: 'https://www.mutualfundssahihai.com/en/what-process-changing-investor-status-minor-major' },
        { label: 'PPFAS Mutual Fund: Investments made on behalf of minors', url: 'https://amc.ppfas.com/faqs/investments-made-on-behalf-of-minors/index.php' },
        { label: 'Clubbing of income under the Income-tax Act, 2025 (Sections 97 to 101)', url: 'https://drspv.in/knowledge-bank/income-tax/ch-17-clubbing-income-sec60-65/' },
        { label: "Upstox: Your child's mutual fund has changed (May 2026)", url: 'https://upstox.com/learning-center/mutual-funds/your-child-s-mutual-fund-has-changed/article-1629/' },
      ]},
    ],
  },
  {
    id: 8,
    slug: 'sukanya-samriddhi-vs-mutual-funds',
    datePublished: '2026-11-04T16:00:00+05:30',
    title: 'Sukanya Samriddhi vs mutual funds: which is better for your daughter?',
    seoTitle: 'Sukanya Samriddhi vs mutual funds for your daughter | Nuberry',
    subtitle: 'Rates, lock-ins, tax under the new regime, and what each could add up to by the time she is 18 and 21. Checked against the scheme rules and the Oct to Dec 2026 rate.',
    topic: 'Comparison',
    readingTime: '8 min',
    metaDescription: 'Sukanya Samriddhi vs mutual funds for your daughter: 8.2% tax-free vs market-linked returns, lock-ins, new tax regime rules and a worked ₹5,000 a month example.',
    waitlist: {
      title: 'Doing the mutual fund half in her name?',
      text: "Nuberry opens a minor folio in your daughter's name and runs the SIP for you, and gives her a view of it she can follow as she gets older. Join the waitlist and we'll tell you the day it opens.",
    },
    body: [
      // AKSHAY: rewrite these two paragraphs in your own voice.
      { type: 'paragraph', text: 'Neither is better on every count. Sukanya Samriddhi (SSY) pays a government-set, tax-free 8.2% a year right now and locks most of the money until your daughter is 21. An equity mutual fund has no fixed rate, can fall in value, is taxed, and lets you take the money out whenever it is needed.' },
      { type: 'paragraph', text: "So the useful question isn't which one wins. It's what the money is for, and when. This page puts the two side by side with today's rules, runs the same ₹5,000 a month through both, and shows where each one quietly costs you. A disclosure first: Nuberry distributes mutual funds and earns a commission from fund houses on them. We don't offer SSY and earn nothing on it." },
      {
        type: 'key_facts', title: 'Key facts',
        items: [
          '**SSY rate:** 8.2% a year. It has been 8.2% every quarter since January 2024 ([National Savings Institute](https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=179)), and the government kept it there for October to December 2026. It is reset every quarter.',
          "**Who can open SSY:** a parent or legal guardian, for a girl under 10. One account per girl, two per family (more only for twins or triplets).",
          '**SSY deposits:** ₹250 to ₹1.5 lakh a financial year, paid for 15 years. The account matures 21 years after it was opened.',
          '**Getting SSY money out:** up to 50% for her education once she turns 18 or passes Class 10. Full closure early only for marriage after 18, or on compassionate grounds.',
          '**SSY tax:** interest and maturity are tax-free. Deposits are deductible under Section 123 of the Income-tax Act, 2025 (earlier 80C), but only in the old tax regime.',
          "**Mutual funds:** any child, no upper limit, no lock-in (except ELSS, 3 years). Returns are market-linked and gains are taxed, clubbed with a parent's income until 18.",
        ],
      },

      { type: 'heading', text: "What's the actual difference between SSY and a mutual fund?" },
      { type: 'paragraph', text: 'SSY is a small savings scheme run by the government through post offices and banks. A mutual fund pools money into shares, bonds or both, and its value moves with those markets. Everything else follows from that.' },
      { type: 'table', text: true, headers: ['', 'Sukanya Samriddhi', 'Equity mutual fund in her name'], rows: [
        ['Return', '8.2% a year (Oct to Dec 2026), reset every quarter', 'Market-linked. No fixed rate, and can be negative'],
        ['Who it is for', 'Girls under 10 at opening', 'Any child, any age'],
        ['How much', '₹250 to ₹1.5 lakh a year', 'From ₹100 to ₹500 a month in most funds, no upper limit'],
        ['How long you pay', '15 years from opening', 'As long as you choose'],
        ['When the money is free', 'At 21 years from opening. 50% earlier for education after 18', 'Any time (ELSS: after 3 years)'],
        ['Tax on deposits', 'Deduction up to ₹1.5 lakh, old regime only, shared with EPF, PPF and others', 'None, except ELSS in the old regime'],
        ['Tax on the return', 'None', 'Capital gains tax. Clubbed with a parent until 18'],
        ['Who runs it', 'Guardian until 18, then her', 'Guardian until 18, then her'],
      ], caption: 'Sources: Sukanya Samriddhi Account Scheme, 2019; National Savings Institute SSY rate history, to October to December 2026.' },

      { type: 'heading', text: 'What could ₹5,000 a month add up to in each?' },
      { type: 'paragraph', text: 'Say your daughter is 1. You put ₹5,000 a month into each for 15 years, which is ₹9 lakh paid in. SSY then stops taking deposits and keeps earning until it matures when she is 22. To compare fairly, the mutual fund SIP also stops after 15 years and the money stays invested for the same 21 years.' },
      { type: 'table', headers: ['Assumed return a year', 'Around her 18th birthday', 'At 21 years (age 22)'], rows: [
        ['SSY at 7.5%', '₹18.8 lakh', '₹25.2 lakh'],
        ['SSY at 8.2% (current)', '₹20.2 lakh', '₹27.7 lakh'],
        ['Equity fund at 8%', '₹20.4 lakh', '₹28.1 lakh (₹25.9 lakh after tax)'],
        ['Equity fund at 10%', '₹25.5 lakh', '₹38.0 lakh (₹34.5 lakh after tax)'],
        ['Equity fund at 12%', '₹32.0 lakh', '₹51.6 lakh (₹46.5 lakh after tax)'],
      ], caption: 'Value of ₹5,000 a month for 15 years, ₹9 lakh paid in. SSY is tax-free; fund values are before tax except where shown.' },
      { type: 'assume', title: 'How these are worked out', text: 'Deposits at the start of each month. SSY interest worked out monthly and added once a year, as the scheme rules say; 7.5% shows what a lower future rate would do, since the rate changes every quarter. Fund returns compounded monthly at the stated rate, before fund expenses. "After tax" assumes the whole fund is redeemed in her name in one year after she turns 18, at 12.5% on equity gains above ₹1.25 lakh, with no other gains that year. These rates are assumptions, not promises. Equity funds have returned more and less than this over long periods, and can lose money. Try your own numbers in the [SIP calculator](/calculator/).' },
      { type: 'paragraph', text: "For how monthly investing played out in the past, our [18-year SIP study](/blog/sip-from-birth-to-18-what-the-data-shows/) compares the Nifty 50 with PPF and fixed deposits across 113 start months since 1999, after costs, tax and inflation." },
      { type: 'paragraph', text: 'Read the 8% row next to the 8.2% row. If equity only delivers 8%, SSY comes out ahead after tax, with no risk taken. The fund only pulls clearly ahead if it returns around 10% or more over two decades. Nobody can tell you in advance which row you will land in.' },
      { type: 'paragraph', text: 'Now read the middle column again. Around her 18th birthday the SSY balance is about ₹20 lakh, but she can only take out half of it, and only for education. The fund is all available.' },

      { type: 'heading', text: 'When can your daughter actually use the money?' },
      { type: 'paragraph', text: 'This is the difference most parents underestimate. SSY decides the purpose for you.' },
      { type: 'bullet_list', items: [
        "**Before 18:** SSY money can't be touched except on compassionate grounds, such as a life-threatening illness, and not in the first five years. A mutual fund can be redeemed any time, though the money must be paid to her own bank account.",
        '**From 18 or Class 10, whichever is earlier:** SSY allows up to 50% of the last year-end balance for her education, against proof of admission or fees. Anything else waits.',
        '**Marriage after 18:** SSY can be closed fully, from one month before to three months after the wedding.',
        '**At 21 years from opening:** SSY matures and the whole balance is hers.',
      ]},
      { type: 'paragraph', text: 'If she wants the money at 19 for anything other than college or marriage (a business, a laptop for freelance work, a gap year, a deposit on a flat), half of the SSY balance has to wait until the account matures. A mutual fund has no such rule. That flexibility cuts both ways: it is also easier for you to dip into.' },

      { type: 'heading', text: 'How is each one taxed?' },
      { type: 'subheading', text: 'SSY' },
      { type: 'paragraph', text: 'The interest and the maturity amount are fully tax-free. The deposit deduction is the part that has changed. Under the Income-tax Act, 2025, it sits in Section 123 (the old 80C) and only applies if you file under the old regime. The new regime is now the default, and it has no Section 123 deduction. Even in the old regime, the ₹1.5 lakh limit is shared with EPF, PPF, life insurance premiums, ELSS, tuition fees and home loan principal, so many salaried parents have used it up before SSY.' },
      { type: 'subheading', text: 'Mutual funds' },
      { type: 'paragraph', text: "Until she is 18, any gains you take are clubbed with the income of the parent who earns more and taxed at that parent's rates, after a ₹1,500 a year exemption. After 18 the gains are hers. For equity funds that means 20% on units held 12 months or less, and 12.5% above ₹1.25 lakh of gains a year on units held longer. Because she gets that ₹1.25 lakh limit every year, withdrawing gradually after 18 can cut the tax well below the one-year figure in the table. The full picture is in our [mutual funds for your child guide](/blog/mutual-funds-for-your-child/), and you can test numbers in the [tax calculator](/tax-calculator/)." },
      { type: 'paragraph', text: 'Tax rules change. Confirm how they apply to you with a tax professional before acting.' },

      { type: 'heading', text: 'Can you do both?' },
      { type: 'paragraph', text: "Yes, and many parents do. A common pattern is to put a fixed amount into SSY for the part of the goal that has a known date and purpose, usually higher education, and to run a SIP alongside it for the part that needs to stay flexible. The two don't interfere: SSY sits in her account at a post office or bank, the fund sits in a folio in her name. How to split it depends on your own income, tax regime and what else you hold, so this page won't give you a ratio." },
      { type: 'paragraph', text: "A few practical limits to know before you decide: SSY has to be opened before she turns 10, so the option closes early. Missing the ₹250 minimum in a year puts the account in default until you pay ₹50 for each missed year plus the missed deposits. And SSY only works for daughters. If you have a son too, his money has to go somewhere else, which matters if you want to treat both children the same way." },

      // AKSHAY: this section is where your own view goes. Rewrite it in your voice.
      { type: 'heading', text: 'What most guides get wrong' },
      { type: 'subheading', text: '"SSY gives you 8.2% for 21 years"' },
      { type: 'paragraph', text: 'It gives you 8.2% this quarter. The rate is reset every three months and applies to the whole balance, old deposits included. Between April 2020 and March 2023 it was 7.6%. Back in 2015-16 it was 9.2%. Over 21 years you will almost certainly see several different rates, which is why the table above shows 7.5% as well. Sovereign-backed, yes. Fixed, no.' },
      { type: 'subheading', text: '"SSY saves you tax every year"' },
      { type: 'paragraph', text: 'Only in the old regime, and only if the ₹1.5 lakh limit is not already full. A parent on the new regime, which is now the default, gets no deduction at all for SSY deposits. The tax-free interest is still a real advantage. The deduction is the part most guides still treat as automatic.' },
      { type: 'subheading', text: '"Compare 8.2% with the 12% a SIP gives"' },
      { type: 'paragraph', text: "A SIP doesn't give 12%. Some funds have returned that over some long periods, and others haven't. The honest comparison is a tax-free, government-set rate against a range of possible outcomes after tax. At 8% the fund loses. At 12% it wins clearly. The bigger difference between the two isn't the return at all. It's who decides what the money can be used for, and when." },

      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'faq', items: [
        { q: 'Is Sukanya Samriddhi better than a SIP for a girl child?', a: 'Neither is better on every count. SSY pays a tax-free, government-set rate (8.2% for October to December 2026) but locks most of the money until 21 years from opening. An equity SIP can return more or less, is taxed, and has no lock-in. Many parents use both for different parts of the goal.' },
        { q: 'What is the Sukanya Samriddhi interest rate now?', a: '8.2% a year for October to December 2026. It has been 8.2% since January 2024. The government announces the rate every quarter, so check the latest before you invest.' },
        { q: 'Can I claim an SSY deduction under the new tax regime?', a: 'No. The deduction for SSY deposits is under Section 123 of the Income-tax Act, 2025 (earlier 80C), which is available only in the old regime. SSY interest and maturity are tax-free under both.' },
        { q: 'Can I withdraw from SSY before my daughter turns 21?', a: 'Up to 50% of the previous year-end balance for her education, once she turns 18 or passes Class 10. The account can be closed fully for her marriage after 18, or on compassionate grounds after five years. Otherwise the money stays until maturity.' },
        { q: 'What happens to SSY and a mutual fund when she turns 18?', a: "She takes over both. For SSY, she submits her documents at the post office or bank and operates the account herself. For a mutual fund, SIPs stop and the folio is frozen until she changes its status from minor to major with her own PAN, KYC and bank account. More in [The day your child turns 18](/blog/the-day-your-child-turns-18/)." },
        { q: 'Can I open both for the same daughter?', a: 'Yes. There is no rule against holding an SSY account and a mutual fund folio in the same child\'s name. The folio is opened by you as guardian, the same way as for any minor, as described in [How to open a mutual fund in your child\'s name](/blog/how-to-open-minor-mutual-fund/).' },
      ]},

      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { label: 'India Post: Sukanya Samriddhi Account Scheme, 2019 (scheme text)', url: 'https://www.indiapost.gov.in/documents/offerings/schemesandservices/posb/SukanyaSamriddhiAccountScheme2019English.pdf' },
        { label: 'National Savings Institute (Ministry of Finance): SSY interest rate since inception, including October to December 2026', url: 'https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=179' },
        { label: 'Section 123, Income-tax Act, 2025 and Schedule XV (deductions, earlier 80C)', url: 'https://easevalue.com/income-tax-act-2025/section-123' },
        { label: 'Income Tax Department: Schedule II, Income-tax Act, 2025 (payments from a Sukanya Samriddhi account are not taxed)', url: 'https://www.incometaxindia.gov.in/w/schedule-ii-10' },
        { label: 'SEBI: Investment in units of mutual funds in the name of minor through guardian (12 May 2023)', url: 'https://www.sebi.gov.in/legal/circulars/may-2023/investment-in-units-of-mutual-funds-in-the-name-of-minor-through-guardian_71148.html' },
      ]},
    ],
  },
  {
    id: 2,
    slug: 'what-is-minor-mutual-fund',
    datePublished: '2026-06-10T23:41:53+05:30',
    dateModified: '2026-11-06T12:00:00+05:30',
    title: 'What is a minor mutual fund account? (No jargon)',
    subtitle: "Guardian folios, minor PAN, the change of status at 18. What each term means, and why the name on the folio matters more than it sounds.",
    topic: 'How it works',
    readingTime: '6 min',
    metaDescription: "A minor mutual fund account in plain words: who owns it, who runs it, the terms you'll meet, and why your child's name on the folio matters.",
    body: [
      { type: 'paragraph', text: "A minor mutual fund account is a folio where your child is the only holder and you, as their parent or guardian, run it until they turn 18. Your child owns the units. You make every decision. At 18 it becomes a normal account in their name." },
      { type: 'paragraph', text: "That's the whole idea. The rest of this page explains the vocabulary that makes it sound harder than it is, and why holding the money in your child's name changes what happens to it. For documents, tax and fund types in one place, read [Mutual funds for your child: the complete guide](/blog/mutual-funds-for-your-child/)." },
      {
        type: 'key_facts', title: 'Key facts',
        items: [
          '**Owner:** the child, as the sole holder. Joint holders are not allowed on a minor folio.',
          '**Operator:** a parent, or a guardian appointed by a court, until the child turns 18.',
          "**Child's PAN:** not needed to open it. Needed at 18.",
          "**Paying in:** from your account, the child's, or a joint account of the two ([SEBI, May 2023](https://www.sebi.gov.in/legal/circulars/may-2023/investment-in-units-of-mutual-funds-in-the-name-of-minor-through-guardian_71148.html)).",
          '**At 18:** SIPs stop and the folio is frozen until its status is changed from minor to major.',
        ],
      },

      { type: 'heading', text: 'Is a minor mutual fund account allowed in India?' },
      { type: 'paragraph', text: "Yes. Every fund house accepts folios in a minor's name, from the day a child is born. It isn't a special product. It's the same equity, hybrid and debt schemes adults buy, registered in the child's name with a guardian attached." },

      { type: 'heading', text: 'What do the terms mean?' },
      { type: 'table', text: true, headers: ['Term', 'What it means'], rows: [
        ['Minor folio', 'A mutual fund account where the holder is under 18. The child is the first and only holder.'],
        ['Guardian', 'The adult who runs the folio. A natural guardian (mother or father) or a court-appointed guardian. Grandparents and other relatives can only be guardian by court order.'],
        ['Guardian KYC', "The guardian's own mutual fund KYC, done once with PAN and Aadhaar. This is what the fund house checks, not the child's."],
        ['Minor PAN', "A PAN in the child's name. Not needed to open a minor folio. Needed when the child turns 18, along with their own KYC."],
        ['Change of status (minor to major)', "The form your child submits at 18, with their PAN, KYC and bank account, to unfreeze the folio. Some fund houses call it the MAM form."],
        ['Clubbing', "The tax rule that adds a minor's income to a parent's income until 18. See [clubbing explained](/blog/tax-on-investments-in-childs-name-clubbing/)."],
      ]},

      { type: 'heading', text: "Why does the name on the folio matter?" },
      // AKSHAY: this section is your own story, kept from the old "I wish someone had told me" post.
      { type: 'paragraph', text: 'The day my daughter was born, I thought I did everything right. Called the relatives. Handed out sweets. Opened an FD "for her future". What I didn\'t do was open a single account in her name. Not because I decided against it. Because nobody told me I could.' },
      { type: 'paragraph', text: 'For years I kept the money in my own mutual fund and told myself it was earmarked for her. Earmarked is not the same as hers. I dipped into it once, for a car down payment. Temporarily, obviously. That is how earmarked money works: it stays earmarked until something else needs it more.' },
      { type: 'paragraph', text: "When the folio is in your child's name, that changes. Redemptions can only be paid into a bank account in the child's name, so taking money out becomes a deliberate step rather than a transfer to yourself. The money compounds without interruption. And at 18 it isn't a gift you hand over. It's already theirs." },
      { type: 'pull_quote', text: "Not a gift. Not a transfer. Money they've owned since the day you started." },

      { type: 'heading', text: 'What does waiting a few years cost?' },
      { type: 'paragraph', text: "The same SIP started four years later doesn't just lose four years of instalments. It loses four of the years where compounding does the most work." },
      { type: 'table', headers: ['₹1,000 a month, started', 'Paid in by 18', 'Value at 18'], rows: [
        ['At birth', '₹2.16 lakh', '₹7.6 lakh'],
        ['At age 4', '₹1.68 lakh', '₹4.4 lakh'],
      ], caption: 'At an assumed 12% a year.' },
      { type: 'assume', title: 'How these are worked out', text: 'A ₹1,000 monthly SIP paid at the start of each month, compounded monthly at an assumed 12% a year, before tax and fund expenses. 12% is an assumption, not a promise. Equity funds have returned both more and less than this over long periods, and can lose money. Figures are illustrative only. Try other rates in the [SIP calculator](/calculator/).' },
      { type: 'paragraph', text: '₹48,000 less paid in, about ₹3.2 lakh less at 18. Same money every month, same fund. Only the start date is different.' },

      { type: 'heading', text: 'What do you need to open one?' },
      { type: 'bullet_list', items: [
        "Proof of your child's date of birth, usually the birth certificate",
        'Proof that you are the parent or guardian (the same birth certificate usually does this)',
        'Your own PAN and completed mutual fund KYC',
        "A bank account to pay from: yours, your child's, or a joint one",
      ]},
      { type: 'paragraph', text: "The steps, and where people get stuck, are in [How to open a mutual fund in your child's name](/blog/how-to-open-minor-mutual-fund/)." },

      { type: 'heading', text: 'What happens at 18?' },
      { type: 'paragraph', text: "On the 18th birthday every SIP on the folio stops and no new transactions are allowed until the status is changed from minor to major. Your child needs a PAN, their own KYC and a bank account in their own name to do that. After that the folio is a normal adult account, run by them. More in [The day your child turns 18](/blog/the-day-your-child-turns-18/)." },

      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'faq', items: [
        { q: 'What is a minor mutual fund account?', a: 'A mutual fund folio held in the name of a child under 18, with a parent or court-appointed guardian running it. The child is the sole holder and owns the units.' },
        { q: 'Can a minor folio have a joint holder?', a: 'No. The child is the only holder. The guardian operates the folio but is not a joint holder.' },
        { q: 'Is investing in my child\'s name the same as earmarking my own fund?', a: "No. Money in your own folio is legally yours and easy to redeem for something else. In a minor folio the units belong to the child and redemptions are paid only to a bank account in the child's name." },
        { q: 'Does my child need a PAN to open one?', a: "No. The guardian's PAN and KYC are used. Your child needs a PAN and their own KYC at 18." },
      ]},

      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { label: 'SEBI: Investment in units of mutual funds in the name of minor through guardian (12 May 2023)', url: 'https://www.sebi.gov.in/legal/circulars/may-2023/investment-in-units-of-mutual-funds-in-the-name-of-minor-through-guardian_71148.html' },
        { label: 'SEBI: Investment in the name of minor through guardian and transmission of units (24 December 2019)', url: 'https://www.sebi.gov.in/legal/circulars/dec-2019/circular-on-investment-in-units-of-mutual-funds-in-the-name-of-minor-through-guardian-and-ease-of-process-for-transmission-of-units_45457.html' },
        { label: 'AMFI: Updated guidelines on minor accounts and change of status from minor to major (Best Practices Circular 86, 16 July 2020)', url: 'https://www.amfiindia.com/Themes/Theme1/downloads/circulars/SEBI/CU116-AMFI%20BP%20cir%20No.%2086-16-Jul-2020-%20Updated%20Guidelines%20reg.%20Minors%20Account%20and%20change%20of%20status%20from%20Minor%20to%20Major.pdf' },
      ]},
    ],
  },
  {
    id: 4,
    slug: 'how-to-open-minor-mutual-fund',
    datePublished: '2026-06-10T23:41:53+05:30',
    dateModified: '2026-11-03T15:00:00+05:30',
    title: "How to open a mutual fund in your child's name: documents and steps",
    seoTitle: "How to open a mutual fund in your child's name | Nuberry",
    subtitle: 'The documents you need, the order to do things in, and where people get stuck.',
    topic: 'How it works',
    readingTime: '5 min',
    metaDescription: "Documents required to invest in a mutual fund for a minor in India, guardian KYC, which bank account to use, and the five steps to open the folio.",
    waitlist: {
      title: 'Rather not do the paperwork yourself?',
      text: "Nuberry is building a simpler way to invest in your child's name. Join the waitlist and we'll tell you the day it opens.",
    },
    body: [
      { type: 'paragraph', text: "To open a mutual fund in your child's name you need three things: proof of your child's date of birth, proof that you are their parent or guardian, and your own completed KYC. Your child does not need a PAN, their own KYC or a bank account to start." },
      { type: 'paragraph', text: "This is the guide that would have saved me an afternoon. The documents first, then the steps in order, then the places people get stuck. For the bigger picture (tax, fund types, what happens at 18), read [Mutual funds for your child: the complete guide](/blog/mutual-funds-for-your-child/)." },
      {
        type: 'key_facts', title: 'Key facts',
        items: [
          "**Child's PAN:** not needed to open the folio. It is needed at 18.",
          "**KYC:** only the parent or guardian's. Your child does their own KYC at 18.",
          "**One document can do two jobs:** a birth certificate or passport proves both the date of birth and that you are the parent.",
          "**Paying in:** from your account, the child's account, or a joint account of the two.",
          "**Paying out:** only to a bank account in the child's name (it can be joint with you), so open one before you need to redeem.",
        ],
      },

      { type: 'heading', text: 'What documents are required for a minor mutual fund investment?' },
      { type: 'table', text: true, headers: ['What you need', 'Documents that work', 'Notes'], rows: [
        ["Child's date of birth", 'Birth certificate, passport, school leaving certificate, or a mark sheet that shows the date of birth', 'The birth certificate is the one almost everyone uses'],
        ['Your relationship to the child', 'Birth certificate or passport naming the parents. A court order for a court-appointed guardian', 'Usually the same document as above'],
        ['Your identity and KYC', 'Your PAN, plus completed mutual fund KYC (done once, valid at every fund house)', 'Aadhaar is the quickest route for online KYC'],
        ['A bank account to pay from', "Yours, your child's, or a joint account of the two", 'Allowed since 15 June 2023'],
        ["A bank account for redemptions", "An account in your child's name, alone or joint with you", 'Not needed to start. Needed before any money comes out'],
      ], caption: 'Fund houses and platforms sometimes ask for slightly different documents. Check their form before you start.' },
      { type: 'paragraph', text: "What you don't need: the child's PAN, the child's Aadhaar for KYC, a separate guardian form, or a minor bank account on day one." },

      { type: 'heading', text: 'What does guardian KYC involve?' },
      { type: 'paragraph', text: "Mutual fund KYC is a one-time check of the investor's identity and address, recorded with a KYC registration agency (KRA) and accepted by every fund house. For a minor's folio, it's the guardian's KYC that counts." },
      { type: 'bullet_list', items: [
        "**Already invest in mutual funds?** Your KYC is almost certainly done. Check your status on any KRA website using your PAN.",
        "**Never invested?** Online KYC with your PAN and Aadhaar, a photo and a signature takes about fifteen minutes on most platforms.",
        "**Status anything other than \"validated\"?** Fix it before you apply. An incomplete or on-hold KYC is one of the most common reasons a new folio is rejected.",
      ]},

      { type: 'heading', text: 'How do you open the folio, step by step?' },
      {
        type: 'step', number: 1, title: 'Gather the documents',
        text: "Your child's birth certificate (or passport), your PAN, and the details of the bank account the SIP will be paid from. Scan or photograph them clearly. Most rejections are unreadable uploads.",
      },
      {
        type: 'step', number: 2, title: 'Check your KYC',
        text: "Look up your status on a KRA website. If it isn't done, complete it online before anything else. Nothing moves until it's validated.",
      },
      {
        type: 'step', number: 3, title: 'Choose where to do it',
        text: 'Directly with a fund house, or through an AMFI-registered distributor or platform. Going direct means a separate login for every fund house. A platform puts all of them in one place. Check that it supports minor folios before you sign up, because not all do.',
      },
      {
        type: 'step', number: 4, title: 'Open the minor folio',
        text: "Select the minor option, enter your child's name and date of birth exactly as on the birth certificate, state your relationship as guardian, and upload the proof.",
      },
      {
        type: 'step', number: 5, title: 'Pick a fund and start the SIP',
        text: 'Choose the monthly amount and SIP date, then approve the bank mandate. After that it runs on its own every month. Add your child\'s bank account to the folio whenever you open one.',
      },
      { type: 'pull_quote', text: "Set it up once. Let it run. Check in once a year. That's the whole job." },

      { type: 'heading', text: 'Where do people get stuck?' },
      { type: 'bullet_list', items: [
        "**Name mismatch.** The child's name on the folio must match the birth certificate exactly. A nickname or a missing middle name is the most common reason for a rejected application.",
        "**Birth certificate not ready.** Some municipal certificates take weeks. A passport works too, if your child has one.",
        "**Waiting to open a bank account first.** Older guides say you must. Since June 2023 you don't. Start now and open the account before you need to redeem.",
        "**Stopping the SIP during a market fall.** The most common mistake, and it's the point at which the same money buys the most units.",
      ]},

      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'faq', items: [
        { q: 'Is a PAN card required for a minor to invest in mutual funds?', a: "No. The guardian's PAN and KYC are used to open the folio. Your child needs a PAN and their own KYC when they turn 18 and the folio changes from minor to major." },
        { q: 'Can I use my own bank account for my child\'s SIP?', a: "Yes. Since 15 June 2023, SIPs and lump sums for a minor's folio can be paid from the parent or guardian's account, the child's account, or a joint account. Redemptions are paid only to an account in the child's name." },
        { q: 'Do I need a separate KYC for my child?', a: 'Not until they turn 18. Before that, only the guardian\'s KYC is required.' },
        { q: 'Can both parents be on the folio?', a: 'No. A minor folio has one holder, the child, and one guardian who operates it. Joint holders are not allowed.' },
      ]},

      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { label: 'SEBI: Investment in units of mutual funds in the name of minor through guardian (12 May 2023)', url: 'https://www.sebi.gov.in/legal/circulars/may-2023/investment-in-units-of-mutual-funds-in-the-name-of-minor-through-guardian_71148.html' },
        { label: 'SEBI: Investment in the name of minor through guardian and transmission of units (24 December 2019)', url: 'https://www.sebi.gov.in/legal/circulars/dec-2019/circular-on-investment-in-units-of-mutual-funds-in-the-name-of-minor-through-guardian-and-ease-of-process-for-transmission-of-units_45457.html' },
        { label: 'PPFAS Mutual Fund: Investments made on behalf of minors', url: 'https://amc.ppfas.com/faqs/investments-made-on-behalf-of-minors/index.php' },
        { label: 'Zerodha Fund House: Invest in your child\'s name without a minor bank account (August 2026)', url: 'https://www.zerodhafundhouse.com/blog/invest-in-your-childs-name-without-a-minor-bank-account/' },
      ]},
    ],
  },
  {
    id: 6,
    slug: 'the-day-your-child-turns-18',
    datePublished: '2026-06-10T23:41:53+05:30',
    dateModified: '2026-11-09T18:00:00+05:30',
    title: 'The day your child turns 18: changing a mutual fund from minor to major',
    seoTitle: 'Minor to major mutual fund: what happens at 18 | Nuberry',
    subtitle: 'What happens to the folio on the birthday, what your child needs, the form for each fund house, and the online routes. Checked against SEBI and AMFI rules as of November 2026.',
    topic: 'How it works',
    readingTime: '7 min',
    metaDescription: "What happens to a minor's mutual fund at 18: the frozen folio, stopped SIPs, the documents, the minor to major (MAM) form for each fund house and online options.",
    waitlist: {
      title: 'Want a reminder before the birthday?',
      text: "Nuberry is building a simpler way to invest in your child's name, including a heads-up well before they turn 18. Join the waitlist and we'll tell you the day it opens.",
    },
    body: [
      // AKSHAY: rewrite these two paragraphs in your own voice.
      { type: 'paragraph', text: "On your child's 18th birthday, their mutual fund folio is frozen and every SIP on it stops. Nothing can be bought, sold or switched until your child, now an adult, sends the fund house a change of status request with their own PAN, KYC and bank account." },
      { type: 'paragraph', text: "None of that is hard, but it takes a few weeks, and most of it can be done before the birthday. This page covers what changes on the day, what your child needs, the form for each fund house, and the online routes that skip the paperwork. For the bigger picture (opening the folio, tax, what most guides get wrong), read [Mutual funds for your child: the complete guide](/blog/mutual-funds-for-your-child/)." },
      {
        type: 'key_facts', title: 'Key facts',
        items: [
          '**On the 18th birthday:** the guardian can no longer operate the folio, and no new transactions are allowed until the status changes.',
          '**SIPs, STPs and SWPs:** stop from that date. Your child registers fresh ones after the change.',
          '**Dividends:** still paid or reinvested as usual, because they are not a transaction your child asks for.',
          "**What your child needs:** their own PAN, their own KYC, a bank account in their own name, and a nomination choice.",
          '**The form:** a change of status from minor to major (MAM) form, one per fund house, covering up to nine folios. The fund house sends it at least 30 days before the birthday.',
          '**Tax:** income after the 18th birthday is taxed in your child\'s name, not clubbed with yours.',
        ],
      },

      { type: 'heading', text: 'What happens to a mutual fund when a minor turns 18?' },
      { type: 'paragraph', text: "SEBI and AMFI set the same rules for every fund house. At least 30 days before the birthday, the fund house sends a notice to the folio's registered address with the change of status form. From the birthday itself:" },
      { type: 'bullet_list', items: [
        '**The guardian is locked out.** You can no longer redeem, switch or invest on the folio as guardian.',
        '**The folio is frozen.** No purchase, redemption or switch goes through until the status is changed to major.',
        '**Systematic plans stop.** A SIP, STP or SWP on a minor folio only runs until the day before the birthday, even if the mandate was signed for longer.',
        '**Dividends carry on.** A fund on the IDCW option still pays out to the registered bank account, or reinvests.',
      ]},
      { type: 'paragraph', text: "Nothing is lost while the folio is frozen. The units stay invested and keep moving with the market. What you lose is the SIP instalments that don't happen, and the ability to redeem if your child needs the money soon after 18, for example for college fees." },
      { type: 'paragraph', text: "The months around the birthday can matter more than you'd expect. In our [18-year SIP study](/blog/sip-from-birth-to-18-what-the-data-shows/), an SIP started in March 2002 was worth ₹7,09,974 at 18. One started a month later was worth ₹5,20,554, because its 18th year ended in the April 2020 crash. If the money is needed soon after 18, plan the move to safer options well before the birthday." },

      { type: 'heading', text: 'What documents does your child need?' },
      { type: 'table', text: true, headers: ['What', 'What works', 'Notes'], rows: [
        ['PAN', "Your child's own PAN card", "If they already have a minor PAN, they keep the same number. Update the photo and signature instead of applying for a new one"],
        ['KYC', "KYC in your child's own name, with a KYC registration agency (KRA)", "Your KYC as guardian does not carry over. Online KYC with PAN and Aadhaar is the quickest route"],
        ['Bank account', "A cancelled cheque with your child's name printed on it, or a recent bank statement or passbook", "Convert the minor account to a regular one, or open a new account in their name"],
        ['Signature attestation', 'Signed by you as the guardian on record, their bank, a notary, or a Judicial Magistrate First Class', "Needed for the paper form. The guardian's signature is usually the easiest"],
        ['Nomination', 'A nomination, or a signed choice not to nominate', 'Part of the form'],
        ['Fresh SIP mandate', 'A new SIP form and bank mandate', 'Only if the SIP should continue'],
      ], caption: 'Based on AMFI guidelines for change of status from minor to major. Fund houses may ask for small additions, so check their form.' },

      { type: 'heading', text: 'How do you change a mutual fund from minor to major?' },
      {
        type: 'step', number: 1, title: 'Sort out the PAN (a few months before)',
        text: "If your child has no PAN, apply for one. If they have a PAN issued as a minor, update their photo and signature on it. The number stays the same.",
      },
      {
        type: 'step', number: 2, title: 'Get the bank account ready',
        text: "Most banks convert a minor account to a regular one when the child turns 18, with fresh KYC and a new signature, and some ask for both of you at the branch. If there is no account in your child's name, open one. You need a cheque book with their name printed on it, or a statement.",
      },
      {
        type: 'step', number: 3, title: "Complete your child's own KYC",
        text: "Your child does KYC as an individual, with their PAN and Aadhaar. Check the name and date of birth match the PAN exactly. A mismatch is the most common reason a request bounces.",
      },
      {
        type: 'step', number: 4, title: 'Submit the change of status',
        text: 'Online through MFCentral or the registrar, where your folio is eligible, or on paper with the MAM form at the fund house or its registrar (CAMS or KFintech). One form per fund house, listing up to nine folios. The links are in the next section.',
      },
      {
        type: 'step', number: 5, title: 'Restart the SIP',
        text: "Once the folio shows your child as the holder, they register a new SIP and bank mandate in their own name. Check the nominee too. From here, every decision on the money is theirs.",
      },
      { type: 'pull_quote', text: 'Start at 17 and a half. The paperwork waits for no one, but the birthday does not wait for the paperwork.' },

      { type: 'heading', text: 'Where do you get the minor to major form for each fund house?' },
      { type: 'paragraph', text: "AMFI prescribes one standard change of status form (the MAM form) for every fund house, and many fund houses publish their own copy of it. Use the fund house's version if it has one; otherwise the AMFI form carries the same fields. Send one form to each fund house your child holds, listing every folio with that fund house." },
      { type: 'table', text: true, headers: ['Fund house', 'Form'], rows: [
        ['Any fund house', '[AMFI standard MAM form](https://www.amfiindia.com/Themes/Theme1/downloads/MAMForm-forchangeinstatusfromMinortoMajor.pdf)'],
        ['Nippon India Mutual Fund', '"Change of Status from Minor to Major", on the [Nippon India forms page](https://mf.nipponindiaim.com/investor-services/downloads/forms) under Update Folio Details'],
        ['HDFC Mutual Fund', '[Request for change in status from Minor to Major](https://files.hdfcfund.com/s3fs-public/2025-06/Request%20for%20change%20in%20status%20from%20Minor%20to%20Major%20100625%20V1%20Editable%20form.pdf)'],
        ['Bajaj Finserv Mutual Fund', '[Request for change in status from Minor to Major](https://www.bajajamc.com/sites/default/files/2025-09/minor_to_major_form.pdf)'],
        ['Mirae Asset Mutual Fund', '[Minor to Major Application Form](https://www.miraeassetmf.co.in/docs/default-source/service-forms/minor-to-major-application-form.pdf?sfvrsn=58a238e_2)'],
        ['SBI Mutual Fund', '[MAM form for change in status from minor to major](https://www.sbimf.com/docs/default-source/pdf/form/existinginvestor/minor-to-major-change-forms/mam-form--for-change-in-status-from-minor-to-major.pdf?sfvrsn=e5f2456f_2)'],
        ['UTI Mutual Fund', '[Form for updation of status minor to major](https://doc.utimf.com/v1/AUTH_5b9dd00b-8132-4a21-a800-711111810cee/UTIContainer/UTI_MaM_Form20180406-152237.pdf). An older format with no FATCA section; if UTI asks for more, use the AMFI form'],
        ['quant Mutual Fund', '[Request for change in status from Minor to Major](https://quantmutual.com/Admin/Pdf/Request_for_change_in_status_from_Minor_to_Major.pdf)'],
        ['Fund houses serviced by CAMS', '[CAMS minor attaining majority request form](https://www.camsonline.com/Investors/Service-requests/Service-Request-Forms/Minor-attains-Major)'],
      ], caption: 'Links checked November 2026. Fund houses update their forms, so if a link breaks, search the fund house site for "minor to major".' },
      { type: 'paragraph', text: "For Kotak, ICICI Prudential or any fund house not listed, use the AMFI form and submit it at the fund house's branch or its registrar's service centre. Your child's account statement names the registrar. [AMFI's guidelines on minor accounts](https://www.amfiindia.com/Themes/Theme1/downloads/circulars/SEBI/CU116-AMFI%20BP%20cir%20No.%2086-16-Jul-2020-%20Updated%20Guidelines%20reg.%20Minors%20Account%20and%20change%20of%20status%20from%20Minor%20to%20Major.pdf) (PDF) list what the fund house will ask for." },

      { type: 'heading', text: 'Can you do it online?' },
      { type: 'paragraph', text: "Often, yes. **MFCentral**, the common platform run by the two registrars CAMS and KFintech, lists minor to major as a service request across fund houses. It needs your child's KYC done first and works through the guardian's login. **CAMS** also runs its own online request for the funds it services, with OTP checks and an eSign from the guardian, and needs both of you present." },
      { type: 'paragraph', text: "Online requests depend on the folio's details being complete and matching, so not every folio qualifies. If yours doesn't, the paper form always works." },

      { type: 'heading', text: 'What most guides get wrong' },
      // AKSHAY: this section is where your own view goes. Rewrite it in your voice.
      { type: 'subheading', text: '"It happens automatically at 18"' },
      { type: 'paragraph', text: "It doesn't. The fund house sends a reminder, but nothing changes until your child applies. A folio can sit frozen for years if nobody does. The money is safe, but the SIP isn't running and nobody can take money out." },
      { type: 'subheading', text: '"Do it after the birthday"' },
      { type: 'paragraph', text: "The form can only be processed once your child is 18, but everything it needs can be ready before. PAN updates and bank conversions take weeks. Get them done in the months before, and the form is a ten-minute job on the day." },
      { type: 'subheading', text: '"One form covers all their funds"' },
      { type: 'paragraph', text: "One form covers all the folios at one fund house, up to nine. If your child holds funds from three fund houses, that is three forms, or three requests online." },

      { type: 'heading', text: "What changes for tax?" },
      { type: 'paragraph', text: "Income that arises after the 18th birthday is your child's own, not clubbed with yours. For a mutual fund, the gain arises on the date of redemption, so units bought years ago and redeemed after 18 are taxed in your child's name, with their own basic exemption and their own ₹1.25 lakh a year exemption on equity gains. A redemption after 18 has to wait for the status change, which is one more reason to start early. The full detail is in [Tax on investments in your child's name: clubbing explained](/blog/tax-on-investments-in-childs-name-clubbing/). Tax rules change, so check with a tax professional before you redeem." },

      // AKSHAY: the original story, kept. Trim or rewrite as you like.
      { type: 'heading', text: 'Two versions of that day' },
      { type: 'paragraph', text: "Picture the birthday. You're sitting together, chai or dinner somewhere, and you say: we started investing for you the day you were born. Here's what it looks like now." },
      { type: 'paragraph', text: "**The first version:** a statement in their name. Eighteen years of SIPs that never stopped. A number that can cover college, fund a first attempt at something, or simply mean they don't start adult life owing anyone. It's already theirs. The change of status form is the last thing you sign as their guardian." },
      { type: 'paragraph', text: "**The second version:** the FD you kept renewing, dipped into for a renovation one year and something urgent another. What's left covers some of the fees. You loved them exactly as much. The outcome is just different." },
      { type: 'pull_quote', text: 'The message is worth more than the corpus. The corpus is just the proof.' },

      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'faq', items: [
        { q: 'What happens to a minor\'s mutual fund when they turn 18?', a: "The folio is frozen from the 18th birthday. The guardian can no longer operate it, SIPs, STPs and SWPs stop, and no new transactions are allowed until the status is changed from minor to major. Dividends continue to be paid or reinvested." },
        { q: 'What documents are needed to change a mutual fund from minor to major?', a: "The change of status (MAM) form, a copy of your child's PAN, their KYC acknowledgment, a cancelled cheque with their name printed on it or a recent bank statement, a nomination choice, and the signature attested by the guardian on record, their bank, a notary or a Judicial Magistrate First Class." },
        { q: 'Is the minor to major form different for each fund house?', a: "AMFI prescribes one standard format and many fund houses publish their own copy. You send one form to each fund house your child holds, listing up to nine folios with that fund house." },
        { q: 'Can I change a mutual fund from minor to major online?', a: "Often. MFCentral lists it as a service request across fund houses once your child's KYC is done, and CAMS runs an online request with OTP and the guardian's eSign for the funds it services. If a folio isn't eligible online, the paper form works." },
        { q: 'Does my child need a new PAN at 18?', a: "No. If they were issued a PAN as a minor, the number stays the same. Update the photo and signature on it before the change of status." },
        { q: 'What happens to the SIP after the status changes?', a: 'It does not restart on its own. Your child registers a new SIP and bank mandate in their own name.' },
      ]},

      { type: 'heading', text: 'Sources' },
      { type: 'sources', items: [
        { label: 'AMFI: Updated guidelines on minor accounts and change of status from minor to major (Best Practices Circular 86, 16 July 2020)', url: 'https://www.amfiindia.com/Themes/Theme1/downloads/circulars/SEBI/CU116-AMFI%20BP%20cir%20No.%2086-16-Jul-2020-%20Updated%20Guidelines%20reg.%20Minors%20Account%20and%20change%20of%20status%20from%20Minor%20to%20Major.pdf' },
        { label: 'AMFI: Standard MAM form for change in status from minor to major', url: 'https://www.amfiindia.com/Themes/Theme1/downloads/MAMForm-forchangeinstatusfromMinortoMajor.pdf' },
        { label: 'SEBI: Investment in the name of minor through guardian and transmission of units (24 December 2019)', url: 'https://www.sebi.gov.in/legal/circulars/dec-2019/circular-on-investment-in-units-of-mutual-funds-in-the-name-of-minor-through-guardian-and-ease-of-process-for-transmission-of-units_45457.html' },
        { label: 'HDFC Mutual Fund: Investments made on behalf of minors', url: 'https://www.hdfcfund.com/investor-services/investments-made-behalf-minors' },
        { label: 'Tata Mutual Fund: How to convert a minor\'s folio to major status', url: 'https://www.tatamutualfund.com/blogs/how-convert-minors-mutual-fund-folio-major-status-step-step-guide' },
        { label: 'Value Research: How to simplify your fund transactions with MFCentral', url: 'https://www.valueresearchonline.com/stories/50100/how-to-simplify-your-fund-transactions-with-mfcentral/' },
      ]},
    ],
  },
]

export function getBlogBySlug(slug) {
  return blogs.find(b => b.slug === slug)
}
