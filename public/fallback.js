// Backup analysis for all 160 demo emails, written in advance.
// Used ONLY when the live Claude call fails (no internet, API down, limit reached),
// so a live demo never breaks. The page says clearly when it is showing this.
// Format: id|category code|urgency (1-3)|reason|summary
// Codes: C Claims · Q Quotes · P Policy changes · R Renewals & cancellations
//        B Billing · X Complaints · I Questions · N No action
window.AXIS_FALLBACK=`
e1|C|3|Accident 20 minutes ago, car stranded on motorway|Rear-ended on the A5 near Oeiras; car won't move and he needs a tow.
e2|C|3|Active leak already damaging the neighbour below|Water leaking under the kitchen sink since last night, now reaching the flat below.
e3|Q|2|New car quote, no deadline given|Wants a comprehensive quote for a 2021 Peugeot 208; 34, clean record, Braga.
e4|Q|3|Bank needs cover before the 15 December deed|Needs home insurance for a T2 in Setúbal before the deed on 15 December.
e5|P|2|Address change across all policies|Moved to a new address in Porto and wants all policies updated.
e6|R|2|Renewal price rose sharply, client may leave|Car premium rose from €412 to €498 with no claims; considering switching.
e7|C|2|Small windscreen chip, car still drivable|Stone chipped the windscreen; asks if glass cover applies and where to repair.
e8|Q|2|Family health quote, no deadline|Wants health insurance prices for two adults and two children, focus on paediatrics and dental.
e9|X|3|Angry client threatens ASF complaint by Friday|Claim S-2025-0932 stalled for two months; threatens regulator complaint and moving all policies.
e10|Q|3|Trip departs this Saturday|Needs travel insurance with medical cover for two people, three weeks in Brazil.
e11|N|1|Insurer newsletter, no action needed|Insurer announces a new SME product and updated commission tables.
e12|P|2|New driver starts next month|Wants to add his 19-year-old son as a driver from next month.
e13|R|2|Car sold, cancellation and refund requested|Sold her Renault Clio last week; wants to cancel and asks about a partial refund.
e14|C|2|Documents sent for an open claim|Sent damage photos and the garage estimate for claim S-2025-1187.
e15|C|3|Stolen keys, client fears a break-in|Bag with house keys stolen; police report filed; asks if a lock change is covered.
e16|I|1|General coverage question, no deadline|Asks whether the home policy covers earthquakes and the cost to add it.
e17|B|3|Policy cancelled on 30 November if unpaid|Direct debit failed after a bank change; wants to pay now to avoid cancellation.
e18|Q|2|Business quote for a new café|New café in Porto with three staff; asks which policies are needed and wants a proposal.
e19|C|3|Dog bit a child, liability claim likely|Dog bit the neighbour's son, who went to A&E; parents upset; has pet liability cover.
e20|N|1|Thank-you note, no action needed|Thanks the broker for handling last month's claim quickly.
e21|C|2|Minor parking damage, note left for owner|Lightly hit a parked car in Leiria and left a note; asks what to do next.
e22|C|3|Car stolen overnight, needs replacement car tomorrow|Car stolen in Odivelas; police report filed; asks about theft cover and a replacement car.
e23|C|2|Hail damage, car still drivable|Hail dented the roof and bonnet; asks whether natural events are covered.
e24|C|3|Flooding happening now in storage room|Overnight rain flooded the basement storage; asks if she can remove items before the assessor.
e25|C|2|Growing damp patch, likely roof leak|Damp stain on the bedroom ceiling is growing; asks if the home policy covers it.
e26|C|2|Lightning surge damaged two appliances|Fridge and washing machine boards burned after a storm; asks if repair is covered.
e27|C|1|Routine reimbursement question|Paid €65 for an out-of-network consultation; asks how to claim reimbursement.
e28|C|3|Exam next week was refused by insurer|MRI on her knee was refused; exam booked next week; wants help to resolve it.
e29|Q|2|Motorbike quote, no deadline|Wants a quote for a used Honda CB500F; 26, four years' licence, Viseu.
e30|Q|2|Rental starts 1 January|Landlady requires contents and liability cover for a T1 in Lisbon from 1 January.
e31|Q|2|Mortgage life cover, wants to compare with bank|Needs life cover for a €180,000 mortgage; 32; wants a cheaper offer than the bank's.
e32|Q|1|Pet insurance quote, no deadline|Wants vet and liability cover for a three-year-old Labrador.
e33|Q|2|Fleet renewal due in February|Plumbing firm in Aveiro wants a quote for six vans before February.
e34|Q|1|Personal accident quote, no deadline|Plays amateur football and wants cheap personal accident cover.
e35|Q|3|Client needs cover before Friday contract|Architect needs professional liability insurance before signing a contract on Friday.
e36|P|3|New car delivered Saturday needs cover|Switching cover from a Renault Clio to a 2023 Toyota Yaris Hybrid delivered Saturday.
e37|P|2|Bank details change for direct debits|Changed banks and wants to update the direct debit on all policies.
e38|P|1|Name change after marriage|Asks to update her surname to Inês Moura Teixeira on all policies.
e39|P|1|Remove driver, asks about lower premium|Son moved to Italy; wants him removed from the policy and asks if the premium drops.
e40|P|2|Add cover before January trips|Wants to add roadside assistance before many long trips from January.
e41|B|1|Payment frequency change, no urgency|Wants to switch home insurance to annual payment and asks about a discount.
e42|P|2|Contents value too low after renovation|New kitchen and appliances; wants the insured contents value updated.
e43|R|2|Home renewal price increase|Home premium rose from €280 to €335 with no changes; asks how to lower it.
e44|R|2|Renewal at month end, excess question|Asks how much she'd save by raising the own-damage excess before renewal.
e45|R|2|Competitor offer, retention risk|Has an offer €120 cheaper for car and home; asks for a better price.
e46|R|3|Policy expires 5 December, no renewal notice|Car policy expires 5 December and no renewal notice has arrived.
e47|R|1|Cancel health policy from January|Employer now provides health insurance; wants to cancel her private policy.
e48|R|2|Trip cancelled, refund requested|Airline cancelled the Morocco trip; wants to cancel the travel policy and get a refund.
e49|R|2|House sold, deed on the 12th|Sold his house in Sintra; wants to cancel the home policy after the deed.
e50|B|2|Charged twice, refund needed|Charged €47.80 twice this month for car insurance; asks for a refund.
e51|B|1|Receipts for tax return|Needs 2026 health insurance receipts for the IRS.
e52|B|3|Missed payment, driving to Madrid tomorrow|Missed the last instalment; asks if she's covered for tomorrow's drive to Madrid.
e53|B|1|Payment method question|Asks whether she can pay by MB Way instead of a Multibanco reference.
e54|I|1|General coverage question, nothing happened|Asks whether the home policy covers broken windows and a glass table top.
e55|I|1|Coverage question about e-scooter|Asks if his liability cover applies when riding an e-scooter to work.
e56|I|1|Occasional driver question|Asks if her 18-year-old daughter can drive the car without being listed.
e57|I|1|Liability question for holiday rental|Asks if liability cover applies if his cat damages a holiday rental.
e58|I|2|Trip to Spain in December|Driving to Seville in December; asks about green card or extra cover.
e59|C|2|Cracks caused by neighbour's works|Neighbour's renovation caused cracks in her ceiling and walls; neighbour denies fault.
e60|I|1|Product question, no deadline|Asks what legal protection cover is and whether it's worth it.
e61|X|3|Three days without any answer, open claim|No answer to calls or emails for three days about an open claim.
e62|X|3|Assessor missed appointment, client lost a workday|Waited all day for the assessor, who never came; demands an explanation and a new date.
e63|X|2|Disputes low settlement offer|Insurer offered €900 against a €2,100 garage estimate; wants to contest it.
e64|C|2|Photos sent for open hail claim|Sent hail damage photos for claim S-2025-1302.
e65|C|2|Documents sent for open claim|Sent the signed claim form and driving licence for claim S-2025-1255.
e66|Q|2|Document sent for pending quote|Sent the car registration document for yesterday's quote request.
e67|C|2|Medical report for reimbursement|Sent the surgery medical report for a reimbursement claim.
e68|N|1|Thank-you note, no action needed|Thanks the broker for help switching insurers.
e69|N|1|Season's greetings, no action needed|Client sends Christmas wishes and thanks for the year.
e70|N|1|Insurer training notice, no client action|Insurer opens registrations for mandatory 2027 broker training.
e71|N|1|Spam, ignore|Spam claiming a free iPhone prize.
e72|N|1|Event invitation, no client action|Brokers' association invites members to a year-end dinner on 18 December.
e73|C|3|Worker injured today, taken to hospital|Employee fell from a ladder at a site in Gaia an hour ago; needs workplace accident steps.
e74|C|2|Animal collision, car damaged|Hit a wild boar on the N2; bumper and headlight broken; asks if covered.
e75|C|2|Car break-in, window and laptop stolen|Window smashed and laptop stolen overnight; police report filed.
e76|C|3|Collapsed wall is a danger to passers-by|Storm brought down a tree and part of her wall onto the pavement.
e77|P|3|Landlord needs proof of cover tomorrow|Needs proof of contents insurance by tomorrow to receive the keys.
e78|I|1|General advice question|Asks if personal accident cover is worth it on top of school insurance.
e79|Q|1|E-bike theft cover quote|Wants theft insurance for a €2,400 e-bike.
e80|C|3|Mother hospitalised, hospital needs guarantee now|Hospital needs the insurer's guarantee letter for her mother admitted this morning.
e81|P|2|Business address change|Company moved to Maia industrial zone; policies need the new address.
e82|Q|1|Holiday home quote, no deadline|Bought a holiday home in Lagos that is often empty; asks what cover to take.
e83|C|2|Own-fault damage in garage|Hit a garage pillar; asks if she has own-damage cover.
e84|C|2|Water heater flooded bathroom|Faulty water heater flooded the bathroom and hallway; water shut off.
e85|I|1|Fines are not insurable|Asks if insurance covers a speeding fine.
e86|I|1|Coverage question about glasses|Asks if any policy covers glasses broken at work.
e87|I|1|Call-back request, no deadline|Has questions about his policy and asks for a call later this week.
e88|P|2|Beneficiary change after divorce|Wants to change the beneficiaries of her life insurance after a divorce.
e89|X|3|Car stuck three weeks, paying for taxis|Car has waited three weeks for assessor approval; using taxis daily.
e90|P|3|Lost green card, travelling Friday|Needs a replacement green card before driving to France on Friday.
e91|Q|2|Restaurant opening in March|New restaurant in Guimarães with eight staff; wants a full insurance proposal.
e92|C|2|Vet surgery reimbursement|Cat had emergency surgery costing €640; asks how to claim.
e93|R|2|Client leaving, wants to cancel all|Moving car and home insurance elsewhere; asks about the cancellation deadline.
e94|I|1|Excess explanation needed|Asks whether a €250 excess means she always pays €250 per claim.
e95|C|3|Hit-and-run cyclist now in A&E|Hit by a car while cycling this morning; driver fled; has personal accident cover.
e96|I|1|Client confused by insurer letter|Received a letter about updating the insured value and doesn't understand it.
e97|I|1|Discount question for home alarm|Installed an alarm and asks if it lowers the premium.
e98|X|3|Client may be driving uninsured|Inspection says her car has no valid insurance; she was never told it was cancelled.
e99|Q|2|Young driver quote|18, licence for a month; wants the cheapest cover for a 2015 Seat Ibiza.
e100|B|1|Change of debit date|Wants the direct debit moved to the 26th, after payday.
e101|C|3|Multi-car crash happened half an hour ago|Caught in a pile-up on the VCI in Porto; police arriving; asks what to collect.
e102|C|2|Cracked windscreen reduces visibility|Windscreen cracked across in the cold; asks if glass cover applies.
e103|C|2|Vandalism, police report filed|Car keyed along its length; asks if vandalism is covered.
e104|C|2|Damage during municipal towing|Car came back from the EMEL tow with a dented door.
e105|C|3|Broken down on motorway with two young children|Stranded on the A1 near Pombal; asks for roadside assistance number.
e106|C|1|Small headlight damage, photos available|A stone from a lorry broke a headlight; asks if covered.
e107|C|2|Wall broken to fix gas leak|Gas leak fixed but the kitchen wall was opened; asks if repair is covered.
e108|I|1|Phone dropped in pool, cover question|Asks if contents insurance covers a phone that fell in a pool.
e109|C|3|Fire damage, client can't sleep at home tonight|Smoke and water from a fire below damaged his living room; asks about hotel cover.
e110|C|3|Home burglary, valuables stolen|Jewellery, laptop and TV stolen over the weekend; police report filed.
e111|C|2|Burst pipe, plumber tomorrow|Pipe burst inside a bathroom wall; asks if approval is needed before opening it.
e112|C|3|Rain coming in through broken window|Storm broke a bedroom window; temporary plastic cover; asks to repair now.
e113|C|2|Dog bitten, other owner identified|Dog needed stitches after a bite in the park; asks who pays the vet.
e114|C|2|Birth costs reimbursement|Gave birth in a private hospital two weeks ago; asks if delivery is covered.
e115|C|2|Physio needs pre-authorisation|Prescribed 20 physio sessions after shoulder surgery; asks about cover.
e116|C|1|Optical reimbursement question|Bought €320 glasses; asks if health policy covers optics.
e117|Q|3|Van needs cover from Monday|New Renault Trafic for gardening business needs insurance from Monday.
e118|Q|2|Bank needs home insurance|Bought a 120 m² T3 in Braga built in 2008; needs a home insurance quote.
e119|Q|2|Short-term rental insurance|Runs a local accommodation flat in Porto; asks what cover is required.
e120|Q|1|Individual health quote|45, wants individual health cover with consultations and hospital.
e121|Q|2|Erasmus from February|Six months in Poland from February; needs health and travel cover.
e122|Q|2|Drone liability is mandatory|Has a 900 g drone and needs liability insurance.
e123|Q|2|Domestic worker needs workplace cover|Hiring a cleaner three days a week; asks about workplace accident insurance.
e124|Q|1|Boat insurance quote|Bought a 5 m motorboat kept in Setúbal; asks if they insure boats.
e125|Q|2|EV comprehensive quote|Buying a 2024 Tesla Model 3; 41, no accidents; wants a quote.
e126|Q|1|Life cover to protect children|37 with two children; asks about life insurance options.
e127|P|2|Contents cover moves on the 1st|Moved to Matosinhos; contents policy must move to the new address.
e128|P|2|Add spouse to health policy|Wants to add her 39-year-old husband to her health insurance.
e129|P|1|New plate number on policy|Imported car got its Portuguese plate; asks to update the policy.
e130|P|1|Add bicycle to contents cover|Wants her €1,800 bicycle added to contents cover against theft.
e131|P|1|Cover upgrade question|Asks if moving from third-party to own-damage cover is worth it.
e132|R|2|Health renewal up 18%|Health premium rose 18% at renewal due to age; asks for alternatives.
e133|R|1|Review cover before renewal|Wants to review home cover before renewal to drop what he doesn't need.
e134|X|2|Unwanted renewal charged €390|Car policy renewed automatically after she sold the car; wants a refund.
e135|R|2|Car scrapped, cancel policy|Car was scrapped and he has the certificate; wants to cancel.
e136|R|1|Pet died, cancel pet policy|Her dog died last week; wants to cancel the pet insurance.
e137|P|2|Claims history letter needed|Needs a five-year no-claims declaration for another insurer.
e138|B|2|Invoices show wrong tax number|Invoices have the wrong NIF; asks to correct and reissue this year's.
e139|B|3|Payment reference expired, risk of lapse|Multibanco reference expired yesterday; asks for a new one to keep cover.
e140|B|2|Unexplained higher charge|Debit was €62 instead of the usual €54; asks why.
e141|I|1|Towing cover question|Asks if towing from home to a garage is included.
e142|I|1|Student room contents question|Asks if her parents' home policy covers her laptop in a student residence.
e143|I|2|Foreign friend driving over Christmas|Asks if a German friend can drive his car during Christmas.
e144|I|1|Electrical damage cover question|Asks if her home policy covers electrical damage.
e145|I|1|Garage choice question|Asks if he can use his own garage after an accident.
e146|X|3|Reimbursement two months late, formal complaint threatened|Still waiting for €1,450 surgery reimbursement; will file a formal complaint this week.
e147|X|2|Rude phone service, wants it recorded|Was hung up on by the support line and wants it registered.
e148|X|2|Poor repair by network garage|Door paint doesn't match after repair; wants it redone.
e149|C|2|Accident report submitted|Sent the signed joint accident report and photos from yesterday.
e150|C|2|Hospital invoices for reimbursement|Sent hospital stay invoices for reimbursement.
e151|C|2|Police report for car theft claim|Sent the police report for the stolen car claim.
e152|N|1|Thank-you note, no action needed|Thanks the broker after receiving her reimbursement.
e153|N|1|Referral, no action needed|Recommended the broker to his brother-in-law.
e154|N|1|Insurer notice, no client action|Insurer updates Auto Mais general conditions from 1 January 2027.
e155|N|1|Portal maintenance notice|Broker portal unavailable Sunday 02:00–06:00 for maintenance.
e156|C|3|Motorbike crash 15 minutes ago|Fell on oil at a Setúbal roundabout; only scraped but the bike won't start.
e157|C|3|Ceiling collapse with exposed wires, elderly mother at home|Part of the kitchen ceiling fell after a leak; wires exposed.
e158|X|3|Court summons, 10-day deadline|Being sued over a past accident; has legal protection; must respond within 10 days.
e159|R|3|Elderly client distressed about cancellation|Granddaughter writes that her 84-year-old grandmother fears her home policy will be cancelled.
e160|Q|2|First car quote for young driver|23, licence for two years; wants a quote for a 2019 Fiat 500.
`;
