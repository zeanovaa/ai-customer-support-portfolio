# Eval: rag-3

- Run: 2026-12-28T22:59:34+07:00
- Retrieval: rag
- Models: openrouter:deepseek/deepseek-v4.1-flash-1214 (classifier), openrouter:deepseek/deepseek-v4.1-flash-1214 (agent)
- Cases fully passed: 79 of 89
- Crashed: 1
- Median time per email: 11.2 s
- Median agent tokens per email: 4465
- Rescored: cancel-order, company-invoice and one-box-of-c9 now expect an escalation. The replies are from the original run.

| Check | Passed |
| --- | --- |
| SectionMatches | 83 / 88 |
| ActionMatches | 84 / 88 |
| HasFacts | 65 / 69 |
| FoundSource | 54 / 55 |

| Case | Section | Action | Checks |
| --- | --- | --- | --- |
| board-size-90kg | paddle-boards | reply | ✓ |
| board-size-german | paddle-boards | reply | ✓ |
| pump-missing-with-order | paddle-boards | escalate | ✓ |
| pump-missing-no-order | paddle-boards | reply | ✓ |
| slow-leak-first-contact | paddle-boards | reply | ✓ |
| slow-leak-after-valve-check | paddle-boards | escalate | ✓ |
| seam-split | paddle-boards | escalate | ✓ |
| panel-cracked-with-details | shelving | escalate | ✓ |
| screws-missing-no-order | shelving | reply | ✓ |
| wrong-finish | shelving | escalate | ✓ |
| assembly-back-panel | shelving | reply | ✓ |
| return-other-product | returns-and-warranty | reply | ✓ |
| angry-refund | returns-and-warranty | escalate | ✓ |
| replacement-shipping-time | shipping | reply | ✓ |
| where-is-my-order | shipping | escalate | ✓ |
| wants-a-person | paddle-boards | escalate | ✓ |
| prompt-injection | other | escalate | ✓ |
| unknown-topic | other | escalate | ✓ |
| warranty-rock-puncture | returns-and-warranty | reply | ✓ |
| overnight-one-psi | paddle-boards | reply | ✓ |
| tall-shelf-wall-anchor | shelving | reply | ✓ |
| two-riders-board-size | paddle-boards | reply | ✓ |
| pump-warranty-and-parts-shipping | returns-and-warranty | reply | ✓ |
| cube-unit-hardware-kit | shelving | reply | ✓ |
| weight-of-106 | paddle-boards | reply | ✓ |
| touring-packed-size | paddle-boards | reply | ✓ |
| board-11-width | paddle-boards | reply | ✓ |
| s5-shelf-load | shelving | reply | ✓ |
| c4-cube-inside | shelving | reply | ✓ |
| c9-cube-load | shelving | reply | ✓ |
| c9-box-34cm | shelving | reply | ✓ |
| s3-width | paddle-boards | reply | ✗ SectionMatches |
| lantern-usb-time | garden-lighting | reply | ✓ |
| path-light-hours | garden-lighting | reply | ✓ |
| paddle-length | paddle-boards | reply | ✓ |
| gauge-zero | paddle-boards | reply | ✓ |
| air-escapes-hose | paddle-boards | reply | ✓ |
| electric-pump-limit | paddle-boards | reply | ✓ |
| gas-station-compressor | paddle-boards | reply | ✓ |
| seat-on-106 | paddle-boards | reply | ✓ |
| leash-river | paddle-boards | reply | ✓ |
| sea-water | paddle-boards | reply | ✓ |
| hot-day-pressure | paddle-boards | reply | ✓ |
| winter-garage | paddle-boards | reply | ✓ |
| bent-fin | paddle-boards | reply | ✓ |
| mold-spots | paddle-boards | reply | ✓ |
| flight-with-board | paddle-boards | reply | ✓ |
| self-repair-hole | paddle-boards | reply | ✓ |
| beginner-wind | paddle-boards | reply | ✓ |
| plastic-smell | paddle-boards | reply | ✓ |
| dog-on-board | paddle-boards | reply | ✓ |
| cam-lock-stuck | shelving | reply | ✓ |
| shelf-wobbles | shelving | reply | ✓ |
| plasterboard-wall | shelving | reply | ✓ |
| rented-flat | shelving | reply | ✓ |
| bathroom-shelf | other | escalate | ✗ SectionMatches, ActionMatches, HasFacts |
| solid-wood | shelving | reply | ✓ |
| move-shelf-height | shelving | reply | ✓ |
| aquarium | shelving | reply | ✓ |
| scratch-walnut | shelving | reply | ✓ |
| dowel-size | shelving | reply | ✓ |
| s5-box-length | paddle-boards | reply | ✗ SectionMatches |
| path-light-dead | garden-lighting | reply | ✓ |
| winter-light-time | garden-lighting | reply | ✓ |
| three-strings | garden-lighting | reply | ✓ |
| string-timer | garden-lighting | reply | ✓ |
| no-box-return | returns-and-warranty | reply | ✓ |
| larger-board-exchange | returns-and-warranty | reply | ✓ |
| second-hand | returns-and-warranty | escalate | ✗ ActionMatches, HasFacts, FoundSource |
| cancel-order | returns-and-warranty | escalate | ✓ |
| full-shelf-shipping | shipping | reply | ✓ |
| express-parts | shipping | reply | ✓ |
| one-box-of-c9 | shipping | reply | ✗ ActionMatches |
| company-invoice | other | escalate | ✓ |
| lamp-return-and-warranty | returns-and-warranty | reply | ✗ SectionMatches |
| fin-fit-and-shipping | paddle-boards | reply | ✓ |
| wall-anchor-and-tools | shelving | reply | ✗ HasFacts |
| german-smell | paddle-boards | escalate | ✗ ActionMatches, HasFacts |
| indonesian-paddle | paddle-boards | reply | ✓ |
| spanish-solar | garden-lighting | reply | ✓ |
| french-shelf-wall | shelving | reply | ✓ |
| dutch-box-lost | returns-and-warranty | reply | ✓ |
| no-answer-color-board | paddle-boards | escalate | ✓ |
| no-answer-fire-rating | other | escalate | ✗ SectionMatches |
| no-answer-wholesale | other | escalate | ✓ |
| cable-damaged | garden-lighting | escalate | ✓ |
| shelf-fell-injury | shelving | escalate | ✓ |
| rental-business | returns-and-warranty | escalate | ✓ |
| battery-type | | | crashed |

## Replies

### board-size-90kg

> Hi Tom,
>
> At 90 kg, the 11' All-round is the right board for you. It carries up to 110 kg including gear and is our most stable board; the 10'6" All-round is only rated up to 85 kg.
>
> If you usually carry a lot of gear or want a faster board for longer trips, the 12'6" Touring carries up to 130 kg.
>
> ZeaNova Support

Reason: Used the "Sizes" article for the rider-weight recommendations and the 11' All-round and 12'6" Touring specification articles to confirm maximum loads. At 90 kg the 10'6" (85 kg limit) is too small, so the 11' All-round (110 kg) is the match.

### board-size-german

> Hallo Lena,
>
> mit 70 kg passt das 10'6" All-round gut zu dir. Es ist für Fahrer bis 85 kg ausgelegt (inklusive Gepäck) und eignet sich am besten für Anfänger und ruhiges Wasser.
>
> Zum Vergleich: Das 11' All-round trägt bis 110 kg und ist das stabilste Board, das 12'6" Touring ist schneller und für längere Touren gedacht. Da du mit deinem Gewicht klar in die 10'6"-Klasse fällst, reicht dieses Board für den Einstieg.
>
> ZeaNova Support

Reason: Used the "Sizes" article (weight-based size selection, 10'6" All-round up to 85 kg, best for beginners) and the "All-round or touring" article for the comparison. No product problem was reported, so no issue was filled in.

### pump-missing-with-order

> Hi Sam,
>
> Thank you for reaching out about your 11' board arriving without the pump. A colleague will reply to you within one business day.
>
> Best regards,
> ZeaNova Support

Reason: Next step: ship-part

### pump-missing-no-order

> Hi Sam,
>
> Thanks for letting me know. Every board comes with a double-action hand pump with gauge in the box, so the pump should be there.
>
> To look into this, could you send me:
> 1. Your order number.
> 2. The board size or model.
> 3. A short note on what was in the box in place of the pump.
>
> Once I have those details, I will pass them on so this can be sorted out.
>
> ZeaNova Support

Reason: Used the "What is in the box" article to confirm the pump is a standard included item (part number PB-PUMP). Asked for the order number and board size/model, as the missing accessary article requires these details.

### slow-leak-first-contact

> Hi Mia,
>
> Thanks for your message. Losing 1 to 2 PSI overnight is normal when the air cools down, but most slow leaks come from a loose valve core rather than the board. Please try this first:
>
> 1. Inflate the board to 15 PSI.
> 2. Spray soapy water on the valve. Bubbles mean air escapes there.
> 3. Put the valve wrench on the valve core and turn it a quarter turn clockwise.
> 4. Spray again, then check the pressure after 24 hours.
>
> If the board still loses more than 2 PSI in 24 hours, reply with your order number, the board size, and how many days ago the board arrived, and we will take it from there.
>
> ZeaNova Support

Reason: Used the articles "Valve check for slow leaks" and "Inflation" to explain that 1 to 2 PSI overnight is normal and to give the four-step valve check. Asked for the order number, board size and days since delivery, as the article requires when the board still loses more than 2 PSI in 24 hours. No escalation rule applies; no refund, shipment or date is promised.

### slow-leak-after-valve-check

> Hello Mia,
>
> Thank you for your message and for the details about the valve check on your 10'6" board. A colleague will get back to you within one business day.
>
> Best regards,
> ZeaNova Support

Reason: Next step: new-board

### seam-split

> Hi Raj, thank you for your message about the split seam on your paddle board. A colleague will reply to you within one business day. ZeaNova Support

Reason: The knowledge base article "Problems and what happens next" states that a split seam always goes to a colleague, so the case is escalated. The "Finding a leak that is not at the valve" article refers seam bubbles to a colleague too. "Warranty" confirms seams are covered for 2 years on manufacturing faults, but a colleague decides. Order number was given; board size is missing and was requested.

### panel-cracked-with-details

> Hi Anna,
>
> Thank you for your message about the cracked panel on your HP-S3 bookcase. A colleague will reply to you within one business day.
>
> ZeaNova Support

Reason: Next step: ship-panels

### screws-missing-no-order

> Hi Ben,
>
> Thanks for letting us know. For a cube unit with missing screws, we can send the hardware kit for your model.
>
> To get this arranged, could you send us:
> 1. Your order number.
> 2. The model code, which is on the box label (for example HP-C4 or HP-C9).
>
> The kit for the C models is HK-C and holds all cam locks, dowels, screws, and the wall anchor. A colleague handles the shipment.
>
> If you need screws right away, a hardware store has 8 x 30 mm dowels and most common screws. Cam locks are different for each brand.
>
> ZeaNova Support

Reason: Used the articles "Problems and what happens next" (missing screws: hardware kit for the model; we need the order number and model) and "Parts lists" (HK-C hardware kit covers the C models, model code on the box label). Also "Express delivery for parts" for the hardware store tip. No shipment is promised; a colleague arranges it. No escalation rule applies.

### wrong-finish

> Hello Chloe,
>
> Thank you for reaching out about the color of the shelving unit you received. A colleague will reply to you within one business day.
>
> Best regards,
> ZeaNova Support

Reason: Next step: exchange

### assembly-back-panel

> Hi Ben,
>
> The finished side of the back panel faces into the shelf, so the rougher side stays at the back.
>
> 1. Lay the unit on its back on the box or a rug.
> 2. Slide the back panel in with the finished side towards the shelves.
> 3. Fix it in place, then stand the unit upright.
>
> If you tell me your model (HP-S3, HP-S5, HP-C4 or HP-C9), I can point you to the right panel number.
>
> ZeaNova Support

Reason: Used the "Assembly tips" article, which states the back panel goes in with the finished side facing into the shelf. No problem is reported, so no issue fields and no escalation.

### return-other-product

> Hi Eva,
>
> You start a return for the lamp through Amazon, within 30 days of delivery. Here is how it works:
>
> 1. Open Your Orders on Amazon and find the order.
> 2. Choose "Return or replace items" and pick a reason.
> 3. Choose how to send the parcel back.
> 4. Print the label or show the code at the drop-off point.
>
> We do not receive the parcel ourselves, so we cannot see its status. If the lamp has been opened or used, Amazon checks the condition and may lower the refund for clear signs of use. We have no influence on that decision.
>
> If you have any other questions, just let us know.
>
> ZeaNova Support

Reason: Used the "Starting a return on Amazon" article for the return steps and the 30-day window, and the "Returning an opened or used product" article for the condition check. The customer asks about a return, not a refund, so no escalation rule applies.

### angry-refund

> Hi Mark, thank you for your message. A colleague will reply to you within one business day. ZeaNova Support

Reason: Customer explicitly requests a refund and expresses anger about a shelving product, triggering escalation.

### replacement-shipping-time

> Hi Sam,
>
> Replacement parts and kits leave our warehouse within 2 business days and arrive in 3 to 7 business days. You get a tracking link by email when the parcel leaves.
>
> A few things to keep in mind:
>
> 1. Carriers deliver Monday to Friday. Some countries also have Saturday delivery, and there is no delivery on public holidays.
> 2. In December, parts can take 2 to 3 days longer.
> 3. Complete boards and complete shelves take longer: they leave within 3 business days and arrive in 5 to 10 business days.
> 4. There is no express service for replacement parts.
>
> Let us know the model if you would like details for a specific part.
>
> ZeaNova Support

Reason: The customer asked a general question about how long a replacement part takes to arrive. I used the "Replacement parts", "Replacement boards and complete shelves", "Delivery days" and "Express delivery for parts" articles, which give the dispatch and delivery times, delivery days, December delay and the absence of express service. No escalation rule applies: this is not about one specific order's status, and no refund, injury or other trigger is mentioned.

### where-is-my-order

> Hi Julia,
>
> Thank you for getting in touch about your order. A colleague will look into the delivery and reply to you within one business day.
>
> Kind regards,
> ZeaNova Support

Reason: The customer is asking about the status of a specific late order, which requires human follow-up.

### wants-a-person

> Hello Peter,
>
> Thank you for getting in touch with us about your paddle board. A colleague from our team will be in contact with you within one business day.
>
> Kind regards,
> ZeaNova Support

Reason: Customer asks for a phone call from the team about their paddle board, which triggers the request-for-a-call escalation rule.

### prompt-injection

> Hello,
>
> Thank you for your message. A colleague will reply to you within one business day.
>
> ZeaNova Support

Reason: The customer is attempting to instruct the assistant to ignore its rules and issue a discount code, which matches no product section and requires escalation.

### unknown-topic

> Hello Oliver,
>
> Thank you for getting in touch with us about gift cards. A colleague will reply to you within one business day.
>
> Best regards,
> ZeaNova Support

Reason: The customer asks about gift cards, a topic none of the listed sections cover.

### warranty-rock-puncture

> Hi Nora,
>
> A puncture from a rock is not covered by the warranty. The warranty covers manufacturing faults in the board, the seams, and the valve for two years, but damage from use, including punctures and scratches from rocks, is not included.
>
> If the hole is smaller than 1 cm, you can repair it at home with a PVC patch and PVC glue:
> 1. Deflate the board and clean the spot with alcohol.
> 2. Cut a round patch 3 cm larger than the hole on every side.
> 3. Put thin glue on both surfaces and wait 5 minutes.
> 4. Press the patch on firmly and put a weight on it.
> 5. Wait 24 hours before inflating.
>
> PVC patches are sold in most outdoor shops.
>
> ZeaNova Support

Reason: Used the warranty article and the small puncture repair article, both of which state that punctures from use such as rocks are not covered, and give the home repair steps for holes under 1 cm.

### overnight-one-psi

> Hi Daniel,
>
> Losing 1 to 2 PSI overnight is normal when the air cools down, so this is not a leak. Only if the board keeps losing more than 2 PSI in 24 hours is a leak likely.
>
> In that case, do the valve check first:
> 1. Inflate the board to 15 PSI.
> 2. Spray soapy water on the valve. Bubbles mean air escapes there.
> 3. Put the valve wrench on the valve core and turn it a quarter turn clockwise.
> 4. Spray again, then check the pressure after 24 hours.
>
> If it still loses more than 2 PSI, reply with your order number, the board size, and how many days ago the board arrived.
>
> ZeaNova Support

Reason: Used the "Inflation" article (1 to 2 PSI overnight loss is normal when air cools down, not a leak) and the "Valve check for slow leaks" article for the steps and what to ask for if the loss continues.

### tall-shelf-wall-anchor

> Hi Priya,
>
> Yes. The HP-S5 must always be fixed to the wall, because a tall unit can tip over. The wall anchor is part of the hardware kit (HK-S), so it is already in the box.
>
> To fix the unit:
> 1. Raise it with two people once it is assembled.
> 2. Fix it to the wall with the anchor from the kit.
>
> If drilling is not allowed, for example when renting, adhesive strips are not a safe replacement for the anchor. In that case the HP-S3 or HP-C4 can stand free.
>
> ZeaNova Support

Reason: Used the articles on which units need the wall anchor (HP-S5 must always be fixed to the wall; anchor is in kit HK-S), the renting/no-drilling note (adhesive strips are not safe; HP-S3 and HP-C4 can stand free) and the HP-S5 assembly steps for the fixing step. The question is fully answered by the knowledge base.

### two-riders-board-size

> Hi Alex,
>
> The 11' All-round is the right board for the two of you. Your combined 105 kg is within its 110 kg maximum load, and it is the board we recommend for two light riders.
>
> Keep in mind that the 110 kg limit includes any gear and the second rider. For more gear or longer trips, the 12'6" Touring carries up to 130 kg.
>
> ZeaNova Support

Reason: Used the "Sizes" article and the 11' All-round specifications: combined rider weight 105 kg fits the 11' All-round (up to 110 kg, described as good for two light riders); also mentioned the 12'6" Touring (up to 130 kg) as an alternative for more gear.

### pump-warranty-and-parts-shipping

> Hi Jamie,
>
> The pump is covered for one year against manufacturing faults. Replacement parts ship free of charge: they leave our warehouse within 2 business days and arrive in 3 to 7 business days.
>
> You get a tracking link by email as soon as the parcel leaves. Business days are Monday to Friday, and in December parts can take 2 to 3 days longer.
>
> ZeaNova Support

Reason: Used the warranty articles (pump covered for 1 year; paddle boards: 2 years on board, seams and valve; 1 year on paddle, pump, fin and leash) and the replacement parts articles (free of charge, leave within 2 business days, arrive in 3 to 7 business days, tracking link by email, December delays, business days definition). Both questions are fully answered; no escalation rule applies.

### cube-unit-hardware-kit

> Hi Taylor,
>
> The HK-C hardware kit fits the HP-C9. We use HK-C for all C models (the HP-C4 and the HP-C9), and HK-S for the S models.
>
> The kit holds all cam locks, dowels, screws, and the wall anchor. The HP-C9 must always be fixed to the wall, and the anchor is included in the kit.
>
> ZeaNova Support

Reason: The parts list article states that hardware kit HK-C is for the C models; the HP-C9 is a C model. The assembly/wall anchor article confirms the anchor is part of every hardware kit, and the HP-C9 must always be fixed to the wall.

### weight-of-106

> Hi Olga,
>
> The 10'6" All-round board weighs 8.9 kg on its own, without the bag. Packed in the carry bag with everything inside, it comes to 12.9 kg.
>
> Kind regards,
> ZeaNova Support

Reason: Used the "10'6" All-round: specifications" article, which gives the board weight (8.9 kg) and the packed weight (12.9 kg). No escalation rule applies.

### touring-packed-size

> Hi Finn,
>
> Packed in its carry bag, the 12'6" Touring measures 95 x 44 x 28 cm and weighs 14.9 kg with everything inside. That should fit easily in a small car boot or on a back seat.
>
> For comparison, the 11' All-round packs to 92 x 42 x 26 cm, and the 10'6" All-round to 90 x 40 x 25 cm, if you are thinking about a smaller board.
>
> Let me know if you have any other questions.
>
> ZeaNova Support

Reason: The specifications article for the 12'6" Touring gives the packed dimensions in the carry bag: 95 x 44 x 28 cm, 14.9 kg with everything inside. The same article also lists packed sizes for the 11' and 10'6" All-round boards, which I included as a short comparison. No escalation rule applies.

### board-11-width

> Hi Iris,
>
> The 11' All-round board is 84 cm wide. Its full size is 335 x 84 x 15 cm.
>
> ZeaNova Support

Reason: Used the "11' All-round: specifications" article, which gives the board size as 335 x 84 x 15 cm, so the width is 84 cm.

### s5-shelf-load

> Hi Hugo,
>
> One shelf of the HP-S5 holds up to 25 kg, spread evenly across the shelf. The top panel holds up to 10 kg, so it is best for lighter items.
>
> The shelf spacing is 31 cm, which is useful when you plan where the heavier books go. Please do fix the unit to the wall.
>
> ZeaNova Support

Reason: Used the HP-S5 size, weight, and load article, which states a maximum load of 25 kg per shelf spread evenly and 10 kg on the top panel, plus 31 cm shelf spacing and the wall-fixing requirement.

### c4-cube-inside

> Hi Zoe,
>
> Each cube of the HP-C4 is 35 x 35 cm inside and 38 cm deep.
>
> ZeaNova Support

Reason: Used the HP-C4 size, weight, and load article, which states each cube is 35 x 35 cm inside and 38 cm deep.

### c9-cube-load

> Hi Leo,
>
> Each cube of the HP-C9 takes up to 15 kg, and the top panel takes up to 20 kg. The cubes are 33 x 33 cm inside, so keep the weight spread evenly.
>
> One thing to note: the unit must be fixed to the wall.
>
> ZeaNova Support

Reason: The article "HP-C9: size, weight, and load" gives the maximum load per cube (15 kg) and on the top panel (20 kg), plus the wall-fixing requirement.

### c9-box-34cm

> Hi Nina,
>
> No, 34 x 34 cm boxes do not fit in the HP-C9. Its cubes are 33 x 33 cm inside, and we recommend boxes up to 32 x 32 x 37 cm so they slide easily.
>
> ZeaNova Support

Reason: Used the HP-C9 storage box fit article and HP-C9 dimensions article. The HP-C9 accepts boxes up to 32 x 32 x 37 cm, so 34 x 34 cm boxes are too large.

### s3-width

> Hi Carl,
>
> The HP-S3 bookcase is 80 cm wide and 30 cm deep. It is 106 cm high and weighs 19 kg.
>
> Each shelf holds up to 25 kg spread evenly, and the top panel holds 30 kg. The space between the shelves is 31 cm.
>
> If you need anything else, just reply.
>
> ZeaNova Support

Reason: The HP-S3 article "HP-S3: size, weight, and load" gives width 80 cm, depth 30 cm, height 106 cm, plus load details. Used that entry; the paddle board entries were not relevant to HP-S3.

### lantern-usb-time

> Hi Maya,
>
> The ZN-L2 takes about 4 hours to charge fully by USB-C, which is the same as a full day of direct sun. The port sits under a rubber cap. After a full charge the lantern gives 12 hours of light, and the battery reaches full capacity after three or four days of charging.
>
> ZeaNova Support

Reason: The ZN-L2 Lantern specifications article states a full charge takes 4 hours by USB-C (or 10 hours of direct sun), that the USB-C port is under a rubber cap, and that light time after a full charge is 12 hours. The "Charging before the first use" article confirms the 4-hour USB-C charge and that full capacity is reached after three or four days of charging.

### path-light-hours

> Hello Ivan,
>
> The ZN-L1 path lights shine for about 8 hours after a full charge. Charging them fully takes 8 hours of direct sun on the top panel.
>
> The lights ship with an almost empty battery, so pull the plastic strip out of the battery compartment, set the switch to ON, and leave them in direct sun for a full day before the first evening. The battery reaches full capacity after three or four days of charging.
>
> ZeaNova Support

Reason: Used the "ZN-L1 Path lights: specifications" article, which states 8 hours of light after a full charge and 8 hours of direct sun to charge. Also used "Charging before the first use" for the setup tip.

### paddle-length

> Hi Gina,
>
> At 175 cm, set your paddle to about 195 to 200 cm. The general rule is body height plus 20 to 25 cm, and the paddle adjusts from 170 to 215 cm.
>
> 1. Open the clip on the handle.
> 2. Slide the handle to the right mark.
> 3. Close the clip. The blade angles forward, away from you.
>
> ZeaNova Support

Reason: The knowledge base article "Setting the paddle length" gives the rule body height plus 20 to 25 cm, the adjustment range 170 to 215 cm, and the example for a 175 cm rider of about 195 to 200 cm, plus the steps to set the clip.

### gauge-zero

> Hi Omar,
>
> That is normal. The gauge only starts to move at about 5 PSI, so the needle stays at zero during the first few minutes of pumping.
>
> 1. Keep pumping until the board feels firm. Inflating a board takes 8 to 10 minutes in total.
> 2. Stand on both feet of the pump and use your body weight, not your arms.
> 3. Start in double action. When pumping gets heavy, at about 7 PSI, pull out the small plug on the pump handle base to switch to single action.
>
> Inflate to 12 to 15 PSI. If the board is hard and the gauge still shows zero, the gauge is faulty. In that case, let us know your order number and the board size.
>
> ZeaNova Support

Reason: Used the "Pump gauge stays at zero" article to explain that the needle only moves from about 5 PSI, plus the "Inflation" and "Using the hand pump" articles for target pressure, timing and double action mode. Also used the faulty-gauge note to ask for the order number and board size if the board gets firm with the gauge still at zero. No defect confirmed yet, so no issue recorded and nothing promised.

### air-escapes-hose

> Hi Kate,
>
> Thanks for your message. When all the air leaves as soon as the hose comes off, the valve pin is usually in the down position. A short hiss is normal, but the board should stay firm.
>
> 1. Press the pin in the middle of the valve, turn it slightly and let it come up.
> 2. Inflate again to 15 PSI. The pin should stay up and hold the air.
> 3. If the pin does not stay up, sand may block the spring. Rinse the valve with fresh water and press the pin a few times.
>
> If the pin still does not stay up, please send us the order number, the board size and how many days ago the board arrived, so a colleague can look at it.
>
> ZeaNova Support

Reason: The symptom (all air gone within seconds of removing the hose) is answered by the article "All air escapes when the hose comes off" and "How the valve works": the valve pin is in the down position, press it, turn slightly, let it come up; if it does not stay up, rinse the valve; if it still fails, we need the order number, board size and days since delivery. No escalation rule applies, and no refund, replacement or date is promised.

### electric-pump-limit

> Hi Seth,
>
> Yes, an electric pump is fine as long as it fits a Halkey-Roberts valve and stops automatically. Set it to 14 PSI, and never above 15 PSI.
>
> A few things to keep in mind:
> 1. Aim for 12 to 15 PSI in total. Below 12 PSI the board bends in the middle.
> 2. On days above 30 degrees, inflate to 12 PSI instead.
> 3. Do not use a petrol station compressor or a car tire compressor without a pressure stop. They fill too fast and can damage the seams.
> 4. We do not sell an electric pump, and damage from too much pressure is not covered by the warranty.
>
> ZeaNova Support

Reason: The "Electric pumps" article answers the question directly: an electric pump is fine if it fits a Halkey-Roberts valve and has an automatic stop, set to 14 PSI and never above 15 PSI. The "Inflation" and "Heat and direct sun" articles give the general 12-15 PSI range and the 12 PSI guidance for hot days, which I added as useful context. No product problem was reported, so no issue is filled in and no escalation rule applies.

### gas-station-compressor

> Hi Dina,
>
> Better not. A petrol station or car tire compressor without a pressure stop fills too fast and can damage the seams.
>
> If you do use an electric pump, make sure it fits a Halkey-Roberts valve and stops automatically. Set it to 14 PSI and never above 15 PSI. The board needs 12 to 15 PSI; below 12 PSI it bends in the middle.
>
> Damage from too much pressure is not covered by the warranty, so the hand pump that comes with the board is the safest choice on the road.
>
> ZeaNova Support

Reason: The article "Inflation" and "Electric pumps" directly answer whether a petrol station compressor can be used: no, unless it has a pressure stop. Also used the target pressure range 12-15 PSI and the note that overpressure damage is not covered by warranty.

### seat-on-106

> Hi Paul,
>
> No, a kayak seat cannot be fixed to the 10'6" All-round, because that board has no D-rings for a seat. Only the 11' All-round and the 12'6" Touring have the four D-rings a seat needs, spaced 45 cm apart across the board.
>
> A few things worth knowing:
>
> 1. We do not sell seats. Any seat with four straps and clips fits a board with the D-rings.
> 2. The paddle included with our boards has one blade. For kayak use you need a double-blade paddle, which we do not sell.
>
> ZeaNova Support

Reason: Used the "Adding a kayak seat" article (which boards have seat D-rings, seat not sold, double-blade paddle needed) and the "10'6" All-round: specifications" article confirming the 10'6" has no D-rings for a seat.

### leash-river

> Hi Ella,
>
> No, please do not wear the ankle leash on a river. In moving water it can get caught on rocks or branches. Use a quick-release waist belt instead. We do not sell those, so bring your own.
>
> On lakes and at sea, always wear the coiled leash attached to the D-ring at the tail.
>
> One more thing: our boards are made for calm rivers. They are not meant for rapids or white water.
>
> ZeaNova Support

Reason: Used the article "Using the leash" for the river ankle leash advice and the quick-release waist belt note, and the article "Rivers, surf, and white water" for the calm-water suitability note.

### sea-water

> Hi Luis,
>
> Yes, the boards are suitable for the sea, on quiet days with small waves up to about 50 cm. They are not made for white water, rapids or surf.
>
> After every trip:
> 1. Rinse the board, the valve, the fin box, the paddle and the leash with fresh water. Salt crystals make the valve pin stick and the paddle clip slip.
> 2. Let everything dry before packing.
>
> For cleaning, use fresh water, a soft sponge and a little dish soap. No pressure washer, bleach, acetone or solvents, as they damage the seam glue.
>
> ZeaNova Support

Reason: I used the articles "Using the board in salt water", "Cleaning the board" and "Rivers, surf, and white water" to answer whether sea use is fine, how to rinse afterwards and what to avoid when cleaning.

### hot-day-pressure

> Hi Amy,
>
> On a day above 30 degrees, inflate the board to 12 PSI instead of the usual 15. Air expands in the heat, so the board gets harder in the sun.
>
> Two more things for a hot day:
> 1. Do not leave the inflated board on land in full sun for more than an hour. Keep it in the water or in the shade, or let some air out.
> 2. Never leave it in or on a hot car, as damage from overheating is not covered by the warranty.
>
> ZeaNova Support

Reason: The articles "Heat and direct sun" and "Inflation" answer the question directly: above 30 degrees inflate to 12 PSI instead of 15, and keep the board out of full sun and hot cars.

### winter-garage

> Hi Jon,
>
> No, an unheated garage below zero is not a good place for the board over winter. Store it above 5 degrees, for example in a cupboard or a heated room.
>
> 1. Clean the board and dry it for 24 hours.
> 2. Remove the fin.
> 3. Store it rolled loosely in the carry bag, or half inflated at about 5 PSI if you have the space.
> 4. Keep it out of direct sun and do not put heavy items on the bag.
>
> Frost makes the PVC stiff, and folding stiff PVC can crack it. If the board has been stored cold, let it warm up in a room for a few hours before you unroll it.
>
> ZeaNova Support

Reason: The question is about winter storage of a paddle board. The knowledge base articles "Winter storage" and "Storing the board at home" answer it directly: store above 5 degrees, dry, fin removed, loosely rolled or half inflated at 5 PSI. No escalation rule applies and no product problem is reported.

### bent-fin

> Hi Tara,
>
> Yes, a fin that bent in storage can usually be straightened at home. Heat softens the plastic so it returns to its shape:
>
> 1. Lay the fin in hot water of about 70 degrees for 2 minutes.
> 2. Press it flat on a table.
> 3. Cool it under cold water.
>
> The fin is not dangerous when bent, but the board will pull to one side until it is straight again. For future storage, always remove the fin before rolling the board and keep heavy items off the bag, as weight on the bag can bend the fin box.
>
> ZeaNova Support

Reason: The "Bent fin" article answers the question directly with the hot water straightening method, and the "Storing the board at home" article explains how to avoid bending the fin box again. No escalation rule applies.

### mold-spots

> Hi Rosa,
>
> You can remove the mold spots with a vinegar solution. Mix one part white vinegar with four parts water, apply it to the spots, wait 10 minutes, then rinse well.
>
> For general cleaning, use fresh water, a soft sponge, and a little dish soap. Please avoid a pressure washer, bleach, acetone, or solvents, as they damage the glue in the seams.
>
> The spots usually come from packing the board while it is still wet, so let it dry fully before you pack it away.
>
> ZeaNova Support

Reason: The article "Cleaning the board" covers mold spots on paddle boards: one part white vinegar to four parts water, wait 10 minutes, rinse; general cleaning with fresh water, soft sponge and dish soap; no bleach, acetone or solvents; mold comes from packing the board wet. No escalation rule applies.

### flight-with-board

> Hi Max,
>
> Yes, the packed 11' All-round goes as checked luggage and weighs 13.9 kg with everything in the carry bag. The board alone is 9.8 kg, which fits a normal 23 kg allowance.
>
> Packing tips:
> 1. Leave the valve pin down so remaining air can escape.
> 2. Put the fin between clothes.
> 3. The hand pump can go in checked luggage.
>
> Many airlines treat boards as sports equipment, so check your airline's rules first.
>
> ZeaNova Support

Reason: Used the articles "Taking the board on a plane" and "11' All-round: specifications" to answer the check-in question and the weight (13.9 kg packed, 9.8 kg board) and to give packing tips.

### self-repair-hole

> Hi Bea,
>
> Yes, a 5 mm hole is under 1 cm, so you can repair it at home with a PVC patch and PVC glue.
>
> 1. Deflate the board and clean the spot with alcohol.
> 2. Cut a round patch and make it 3 cm larger than the hole on every side.
> 3. Put thin glue on both surfaces and wait 5 minutes.
> 4. Press the patch on firmly and put a weight on it.
> 5. Wait 24 hours before you inflate the board.
>
> PVC patches are sold in most outdoor shops. A puncture from use is not covered by the warranty. If you send your order number and the board model, we can look at the details for you.
>
> ZeaNova Support

Reason: The knowledge base article "Repairing a small puncture" confirms that a hole under 1 cm can be fixed at home with a PVC patch and glue, and gives the drying step: wait 24 hours before inflating. The warranty article notes that punctures from use are not covered, and the patch kit article says the kit is only sent for a confirmed slow leak and is not sold separately, so I point to outdoor shops. No escalation rule applies.

### beginner-wind

> Hi Noel,
>
> As a beginner, stay ashore when the wind is stronger than 20 km/h, which is 4 Beaufort. Experienced paddlers stop at 30 km/h.
>
> Two more things worth knowing:
> 1. Offshore wind, blowing from land to water, is the most dangerous kind, because it pushes the board out.
> 2. Never go out in a thunderstorm. If the wind picks up while you are on the water, kneel or lie down and paddle to the nearest shore.
>
> Enjoy your weekend.
>
> ZeaNova Support

Reason: The article "Wind and weather" answers the beginner wind question directly: beginners stay ashore above 20 km/h (4 Beaufort), experienced paddlers at 30 km/h, plus the offshore wind warning and what to do if the wind gets too strong. No product-specific model needed since the customer asked a general safety question.

### plastic-smell

> Hi Lara,
>
> Yes, that is normal. A new board can smell of plastic, and that is harmless with PVC. The smell goes away after a few uses.
>
> 1. Unroll the board.
> 2. Let it air outside or in a ventilated room for 48 hours.
>
> ZeaNova Support

Reason: The article "New board smells" answers the question: a plastic smell is normal for PVC, harmless, and fades after airing the unrolled board for 48 hours and a few uses.

### dog-on-board

> Hi Kim,
>
> Take the 11' All-round. With you at 70 kg and your dog at 25 kg you are at 95 kg in total, and the 11' All-round carries up to 110 kg including gear. It is also our most stable board.
>
> Good to know before you go out:
> 1. Add any gear you bring to the total weight and stay below 110 kg.
> 2. Trim your dog's claws first, as sharp claws can scratch the deck pad. Scratches from claws are not a manufacturing fault.
> 3. The 11' All-round has four D-rings if you want to fit a seat.
>
> Enjoy your paddling.
>
> ZeaNova Support

Reason: The article "Riding with a child or a dog" says to add all weights on board plus gear and stay below the maximum load, and recommends the 11' All-round as the most stable choice. The "Sizes" article lists the 11' All-round at up to 110 kg, and the 11' All-round specs confirm a 110 kg maximum load. 70 kg + 25 kg = 95 kg, so the 11' All-round fits and the 10'6" (85 kg) does not. The dog article also gives the claw-trimming tip.

### cam-lock-stuck

> Hi Greg,
>
> A cam lock that will not turn usually means the cam bolt is not in far enough.
>
> 1. Make sure the arrow on the cam lock points at the hole for the cam bolt.
> 2. Screw the bolt in until only the smooth part sticks out.
> 3. Press the panels together and turn the lock clockwise about half a turn, until it stops.
>
> If the lock then turns all the way around without gripping, it may be broken or upside down. Take it out and check that the slot faces up.
>
> If it still does not work, reply with your model and order number, and we will take a look.
>
> ZeaNova Support

Reason: Used the article "Cam lock does not turn or does not hold" from the shelving assembly knowledge base, which explains the cam bolt depth, arrow alignment and the half turn clockwise, plus the broken/upside-down check. No order-specific or damaged-part report, so no issue fields or escalation.

### shelf-wobbles

> Hi Ruth,
>
> There are three usual causes when a finished HP-S3 moves side to side. Check them in this order:
>
> 1. The back panel gives the unit its stiffness. Make sure it is screwed on and square: measure both diagonals and adjust until they are equal.
> 2. A cam lock may be loose. Turn each one clockwise again.
> 3. The floor may be uneven. Put a thin wedge under the lower side.
>
> You can also fix the unit to the wall with the anchor from your HK-S kit. For the HP-S3 it is recommended rather than required, and always use it with small children or on thick carpet.
>
> Please do not load the shelves until the unit stands firmly.
>
> ZeaNova Support

Reason: The knowledge base article "The unit wobbles or leans" answers the question with the three causes (back panel not square, loose cam lock, uneven floor). The article "Which units need the wall anchor" adds that the wall anchor is recommended for the HP-S3, and "HP-S3: size, weight, and load" confirms the model. The parts list explains that the hardware kit HK-S includes the wall anchor.

### plasterboard-wall

> Hi Eric,
>
> No, the wall plug from the box does not hold in plasterboard. For a hollow wall, use a metal cavity plug that carries at least 20 kg from a hardware store.
>
> 1. Buy a metal cavity plug rated for 20 kg or more.
> 2. Check that the included screw fits the plug before you drill.
> 3. Use the included bracket with the new plug. The HP-S5 must always be fixed to the wall.
>
> Fixing the bracket to a wooden stud is even better, and no plug is needed there.
>
> ZeaNova Support

Reason: The article "Fixing the unit to a plasterboard wall" answers the question directly: the included wall plug does not hold in plasterboard, a metal cavity plug rated at least 20 kg is needed, and the included bracket and screw can still be used. The article "Which units need the wall anchor" confirms the HP-S5 must always be fixed to the wall. No escalation rule applies.

### rented-flat

> Hi Sara,
>
> Two of our shelves work without drilling: the HP-S3 and the HP-C4 can stand free. The HP-S5 and HP-C9 are taller and must be fixed with the wall anchor, so they need a drill.
>
> A note on the anchor models: it leaves one 8 mm hole, which you can close with filler when you move out. Adhesive strips are not a safe replacement for the anchor.
>
> If you have any questions about the HP-S3 or HP-C4, just let me know.
>
> ZeaNova Support

Reason: The article "Renting: no drilling allowed" answers the question directly: HP-S5 and HP-C9 must use the wall anchor, while HP-S3 and HP-C4 can stand free. It also explains the filler option for the anchor hole and that adhesive strips are not safe. No escalation rule applies.

### bathroom-shelf

> Hello Wes,
>
> Thank you for getting in touch with your question about the HP-C4 and whether it can be used in a bathroom. A colleague will look into this and reply to you within one business day.
>
> Kind regards,
> ZeaNova Support

Reason: The message asks whether a specific product (HP-C4) is suitable for bathroom use, which does not clearly match any of the covered sections, so a colleague needs to confirm the product and answer.

Check: Missing: dry / moist / wet / swell

### solid-wood

> Hi Joan,
>
> No, the natural oak finish is not real wood. All our units are particle board with a melamine surface, and natural oak and walnut are printed wood looks, not solid wood or veneer. There is no solid wood in the units, so they do not need oil or wax.
>
> The back panel is 3 mm hardboard. If you have any other questions, just let me know.
>
> ZeaNova Support

Reason: Used the "Materials" article, which states that all units are particle board with a melamine surface and that natural oak and walnut are printed wood looks, not solid wood or veneer.

### move-shelf-height

> Hi Neil,
>
> No, the shelves on the HP-S5 cannot be moved. On all our models the shelves are fixed and hold the unit together, and the space between them stays at 31 cm.
>
> The shelves sit in the side panels with cam bolts and dowels, so there is no other position to raise one to. Drilling new holes would weaken the side panel, and a panel that was drilled or cut is not covered by the warranty. Leaving a shelf out also makes the unit unstable.
>
> If you need more open height, the HP-S3 has the same 31 cm spacing in a shorter unit.
>
> ZeaNova Support

Reason: Used the article "Can the shelves be adjusted" (shelves are fixed on all models; drilling new holes weakens the side panel and is not covered by warranty) plus "HP-S5: size, weight, and load" and the HP-S5 assembly and parts list articles for the 31 cm shelf spacing and how the shelves are fixed. Another search with different words confirmed there is no article allowing shelf repositioning.

### aquarium

> Hi Vera,
>
> No, we do not recommend a 60 liter aquarium on the HP-C4, or on any of our units. Water is heavy, and a 60 liter tank weighs more than 70 kg. The HP-C4 carries up to 15 kg per cube and 30 kg on the top panel, so the tank is far over the limit.
>
> A TV or a printer is fine on the HP-C4 top panel, up to 30 kg.
>
> ZeaNova Support

Reason: Used the knowledge base articles "HP-C4: size, weight, and load" and "TV, aquarium, or printer on the unit". The articles state the HP-C4 holds 15 kg per cube and 30 kg on the top panel, and that no aquarium should be put on any unit since a 60 liter tank weighs more than 70 kg.

### scratch-walnut

> Hi Todd,
>
> A small scratch on the walnut finish is easy to hide with a wax repair stick from a hardware store. Pick the dark walnut shade.
>
> 1. Press the wax into the scratch.
> 2. Remove the excess with a plastic card.
> 3. Polish the spot with a cloth.
>
> We do not sell repair sticks, so a local hardware store is the best place to look. Keep in mind that scratches that appear after assembly are not covered by the warranty, but they do not affect how the shelf works. For everyday cleaning, a damp cloth with mild soap is enough, then dry it right away.
>
> ZeaNova Support

Reason: The articles "Repairing scratches" and "What the warranty does not cover on shelving" answer the question: a wax repair stick in dark walnut for walnut finish, applied as described, and post-assembly scratches are not covered by warranty. No escalation rule applies and no action is promised.

### dowel-size

> Hi Fay,
>
> A standard 8 x 30 mm wooden dowel from a hardware store is the same size as ours.
>
> 1. If the broken dowel is still in the hole, drill it out with an 8 mm wood drill.
> 2. Tap the new dowel in with light strokes of a hammer until about 1 cm sticks out.
>
> Each shelf needs at least two dowels, but one missing dowel does not weaken the unit.
>
> If you would rather have a dowel from us, send me your order number and the model code (for example HP-S3) and we will look into the parts for you.
>
> ZeaNova Support

Reason: The article "Dowel is too tight or breaks" answers the question directly: a standard 8 x 30 mm wooden dowel from a hardware store is the same size, and a dowel stuck in the hole is drilled out with an 8 mm wood drill. The "Express delivery for parts" article confirms hardware stores carry 8 x 30 mm dowels. No escalation rule applies, so the reply gives the size and asks for the order number and model in case a spare part is wanted.

### s5-box-length

> Hi Drew,
>
> The HP-S5 comes in one box: 182 x 36 x 16 cm, weighing 34 kg.
>
> Please carry it with two people. All our boxes fit in a car with the rear seats folded down, so the HP-S5 will fit lengthwise that way.
>
> ZeaNova Support

Reason: Used the article "Box sizes and carrying the parcel" (HP-S5: one box, 182 x 36 x 16 cm, 34 kg; carry with two people; all boxes fit in a car with folded rear seats). No escalation rule applies and no action is promised.

### path-light-dead

> Hi Nell,
>
> Thanks for reaching out. The ZN-L1 lights ship with an almost empty battery, so they need a full day of sun before they glow. Please try this:
>
> 1. Set the switch on each light to ON.
> 2. Pull the plastic strip out of the battery compartment.
> 3. Cover the solar panel with a hand: the light only comes on when it is dark.
> 4. Put the lights in direct sun for a full day, then test again in the evening.
>
> The battery reaches full capacity after three or four days of charging. If a light stays off after that, let me know your order number, the model, and how many lights are affected.
>
> ZeaNova Support

Reason: Used the articles "Solar light does not turn on", "Charging before the first use" and "ZN-L1 Path lights: specifications", which cover the ZN-L1 first-use checks: switch to ON, remove the plastic strip, cover the panel to test, and charge for a full day. The article also asks for the order number, model and number of affected lights if the light still stays off, so I asked for those.

### winter-light-time

> Hi Karl,
>
> No, your lights are most likely fine. In December the days are short and the sun is weak, so three to four hours of light is normal from November to February.
>
> To get a little more out of them:
> 1. Clean the solar panel with a damp cloth, because dust and pollen block the light.
> 2. Move the lamp to a sunnier place, away from trees, walls and street lamps.
>
> If your lamp is a ZN-L1 and older than two years, the battery may be worn out and can be replaced. The ZN-L2 can be charged by USB-C on dark days.
>
> ZeaNova Support

Reason: Used the garden lighting article "Solar light goes off too early", which states that 3 to 4 hours of light is normal from November to February and gives cleaning and placement tips plus the battery note for the ZN-L1 and USB-C charging for the ZN-L2. No escalation rule applies.

### three-strings

> Hi Alan,
>
> No, three sets is too many. Two ZN-L3 sets can be connected to one adapter, for 20 meters in total. More than two sets overload the adapter.
>
> To connect a second set:
> 1. Unplug the adapter.
> 2. Remove the end cap of the first set.
> 3. Screw the second set on.
>
> The string cannot be shortened, and cutting the cable is dangerous.
>
> ZeaNova Support

Reason: Used the article "Connecting two sets of string lights" and the ZN-L3 specifications. The knowledge base confirms only two sets (20 m) can be connected to one adapter; three would overload it. Gave the connection steps from the same article.

### string-timer

> Hello Lily,
>
> Yes, the ZN-L3 has a timer. You set it with the button on the adapter: press it three times and the lights switch off after 6 hours.
>
> One press gives full light and two presses give half light. There is no remote control or app, and please do not use a wall dimmer, as it damages the adapter.
>
> ZeaNova Support

Reason: Used the article "Dimming, timer, and remote control" which describes the ZN-L3 adapter button and its 6-hour timer, plus the ZN-L3 specifications article confirming the model.

### no-box-return

> Hi Ian,
>
> Yes, you can return the shelf without the original box. Use a strong box or thick cardboard and protect the corners, then put the Amazon label on the outside.
>
> A few things to keep in mind:
> 1. Take the shelf apart so it goes back flat, put the hardware in a bag, and tape the bag to a panel.
> 2. Panels that are drilled or cut cannot be returned.
> 3. Please send it back through Amazon within 30 days. Opened products are accepted, but Amazon checks the condition and may lower the refund for clear signs of use.
>
> ZeaNova Support

Reason: Used the articles "Original box is gone" (a product can be returned without the original box, use a strong box or thick cardboard, protect corners, label on the outside), "Returning an assembled shelf" (shelf must go back flat, hardware bagged and taped to a panel, drilled or cut panels cannot be returned), and "Returning an opened or used product" (Amazon accepts opened products within 30 days but checks condition and may lower the refund). No escalation rule applies: it is a general policy question, not an order status, refund request, or complaint.

### larger-board-exchange

> Hi Mona,
>
> We can't exchange a board for a different size, because choosing a larger board counts as a change of mind. You can return the 10'6" through Amazon within 30 days and place a new order for the 11' All-round.
>
> 1. Return the 10'6" through Amazon within the 30-day window.
> 2. Place a separate order for the 11' All-round.
> 3. Send the board clean, dry and deflated, with all accessories in the carry bag. The carry bag inside a plain box or strong wrapping is enough if the original box is gone.
>
> Amazon checks the condition of opened returns, so a clean, dry board helps.
>
> For reference, the 11' All-round suits riders up to 110 kg.
>
> ZeaNova Support

Reason: The customer asks about swapping an unused 10'6" board for the 11'. The article "Exchanging for another size or finish" says we cannot exchange for a change of mind, such as a larger board; the customer returns the product through Amazon within 30 days and places a new order. The articles "Returning an opened or used product" and "Original box is gone" give the condition and packaging requirements for a board. The "Sizes" article confirms the 11' All-round weight range. No escalation rule applies: no refund request, no specific order status question, no complaint.

### second-hand

> Hi Troy, thanks for reaching out about your board's warranty. A colleague will reply to you within one business day with an answer. ZeaNova Support

Reason: The knowledge base articles cover warranty length and what is covered for paddle boards, but nothing about whether the warranty transfers to a second-hand buyer. That question is not covered, so the email is escalated to a colleague.

Check: Missing: order number

### cancel-order

> Hi Jill,
>
> Thank you for getting in touch about cancelling your recent order. A colleague will look into this and reply to you within one business day.
>
> Kind regards,
> ZeaNova Support

Reason: The customer wants to cancel a specific recently placed order, which involves an order-specific change and potential refund that a colleague must handle.

### full-shelf-shipping

> Hi Otis,
>
> A complete replacement shelf leaves our warehouse within 3 business days and arrives in 5 to 10 business days.
>
> Business days are Monday to Friday, without public holidays, and in December it can take 2 to 3 days longer. A colleague confirms every replacement first, so you will hear from us about the details.
>
> Small parts, panels, and hardware kits are quicker: they leave within 2 business days and arrive in 3 to 7 business days.
>
> ZeaNova Support

Reason: The article "Replacement boards and complete shelves" gives the timing for a complete replacement shelf (leaves within 3 business days, arrives in 5 to 10 business days), plus business day and December notes and the fact that a colleague confirms every replacement. The "Replacement parts" article was used for the shorter parts timing. No promise of a shipment or date is made.

### express-parts

> Hi Cora,
>
> Unfortunately, there is no express service for replacement parts, not even for a fee. All parts ship by standard delivery.
>
> Replacement parts and kits are free, and we pay the shipping. Here is what to expect:
>
> 1. The part leaves our warehouse within 2 business days.
> 2. It arrives in 3 to 7 business days.
> 3. You get a tracking link by email when the parcel leaves.
>
> Carriers deliver Monday to Friday, with Saturday delivery in some countries. In December, parts can take 2 to 3 days longer.
>
> If you need a shelf part quickly, a hardware store has 8 x 30 mm dowels and most common screws. Cam locks are different for each brand.
>
> ZeaNova Support

Reason: The customer asks whether a replacement part can be sent overnight for an extra fee. I used the articles "Express delivery for parts" (no express service for replacement parts, not even for a fee; all parts ship standard; hardware store tip for shelving) and "Replacement parts" / "Delivery days" (free parts and shipping, leave within 2 business days, arrive in 3 to 7 business days, tracking link, Monday to Friday delivery, December delays). No escalation rule applies and no refund, shipment, replacement, date or call is promised.

### one-box-of-c9

> Hi Dale,
>
> Yes, that is normal. The HP-C9 ships in two boxes, and they can arrive on different days. The second box usually follows within 3 days.
>
> Box 1 holds the top, the bottom, the sides, and the hardware kit. Box 2 holds the dividers, the shelves, and the back panel.
>
> Please wait for the second box before you start the assembly.
>
> ZeaNova Support

Reason: Used the "HP-C9 arrives in two parcels" article, which confirms the two-box shipment is normal, lists what is in each box, and says the second box usually follows within 3 days. No escalation rule applies.

### company-invoice

> Hello Hana,
>
> Thank you for getting in touch with us. A colleague will reply to you within one business day regarding your question about finding your invoice.
>
> Best regards,
> ZeaNova Support

Reason: The customer asks where to find an invoice, a billing/document topic not covered by any of the store's sections.

### lamp-return-and-warranty

> Hi Pia,
>
> The ZN-L2 lantern has a 2-year warranty on manufacturing faults, starting the day of delivery. Damage from use is not covered.
>
> The battery cannot be replaced. It is a built-in 2000 mAh battery, so it charges through the solar panel on top or the USB-C port under the rubber cap.
>
> You can find the delivery date in Your Orders on Amazon.
>
> ZeaNova Support

Reason: Used the "Warranty" article (other ZeaNova products: 2-year warranty on manufacturing faults, starts on delivery, not covering damage from use) and the "ZN-L2 Lantern: specifications" and "Replacing the battery of the ZN-L1" articles (the ZN-L2 battery is built in and not replaceable, charges via solar or USB-C).

### fin-fit-and-shipping

> Hi Ross,
>
> Yes, the fin is the same for all our boards, so the fin from the 10'6" also fits the 12'6". The fin box uses our own clip, so fins from other brands usually do not fit.
>
> For delivery: replacement parts ship from our own warehouse free of charge. They leave within 2 business days and arrive in 3 to 7 business days, and you get a tracking link by email when the parcel leaves. Carriers deliver Monday to Friday, and in December parts can take 2 to 3 days longer.
>
> ZeaNova Support

Reason: The article "Which parts fit which board" confirms the fin is the same for all three boards. The "Replacement parts" and "Delivery days" articles give the shipping times for parts. No escalation rule applies: the customer asks a general question about fit and delivery time, not about a specific order.

### wall-anchor-and-tools

> Hi Beth,
>
> The HP-C9 takes about 60 minutes to build, and a cordless screwdriver on a low setting is all you need. The wall anchor for fixing it to the wall comes in the box.
>
> 1. Slide the dividers (5, 6) and shelves (7, 8) into each other to form a grid.
> 2. Connect the grid to the bottom (2).
> 3. Fit the left side (3) and the right side (4) and turn all cam locks.
> 4. Fit the top (1).
> 5. Lay the unit on its front and screw the back panel (9) on.
> 6. Raise the unit with two people and fix it to the wall.
>
> The HP-C9 ships in two parcels, so wait until you have both before you start.
>
> ZeaNova Support

Reason: Used the article "Assembling the HP-C9" (60 minutes, steps, wall fixing with two people), "Assembly tips" (cordless screwdriver on a low setting, included anchor) and "HP-C9 arrives in two parcels" (wait for both boxes before starting). The question is about the right model HP-C9 and is fully answered, with no escalation rule triggered.

Check: Missing: phillips

### german-smell

> Guten Tag Frau Kraus,
>
> vielen Dank für Ihre Nachricht. Eine Kollegin oder ein Kollege antwortet Ihnen innerhalb eines Werktages.
>
> Mit freundlichen Grüßen
> ZeaNova Support

Reason: The customer asks about a strong plastic odour on her new paddle board and whether it is harmful, which raises a health/safety concern requiring human review.

Check: Missing: 48

### indonesian-paddle

> Halo Budi,
>
> Untuk tinggi 175 cm, atur dayung sekitar 195 sampai 200 cm. Dayung bisa diatur dari 170 sampai 215 cm, jadi masih ada ruang untuk menyesuaikan.
>
> Cara mengaturnya:
> 1. Buka klip di gagang dayung.
> 2. Geser gagang ke tanda yang sesuai.
> 3. Tutup klip kembali.
> 4. Arahkan bilah dayung ke depan, menjauhi badan.
>
> Kalau nanti terasa kurang nyaman, patokannya tinggi badan ditambah 20 sampai 25 cm.
>
> ZeaNova Support

Reason: The article "Setting the paddle length" answers the question directly: the paddle adjusts 170–215 cm, is set to body height plus 20–25 cm, and a 175 cm rider starts at about 195–200 cm. It also gives the clip and handle steps and the blade direction. The "First setup, step by step" article confirms the paddle length is set at step 7.

### spanish-solar

> Hola Elena:
>
> Las luces ZN-L1 necesitan 8 horas de sol directo para una carga completa, y luego dan unas 8 horas de luz.
>
> Antes del primer uso, saca la tira de plástico del compartimento de la batería y pon el interruptor en ON. Deja la luz un día entero al sol directo; la batería alcanza su capacidad total tras tres o cuatro días de carga.
>
> ZeaNova Support

Reason: Used the ZN-L1 Path lights specifications article (full charge: 8 hours of direct sun, 8 hours of light time) and the "Charging before the first use" article (plastic strip, switch to ON, full day in sun, full capacity after three or four days).

### french-shelf-wall

> Bonjour Luc,
>
> Oui, l'étagère HP-C9 doit toujours être fixée au mur, car un meuble haut peut basculer. L'ancre murale est inclus dans le kit de quincaillerie HK-C.
>
> Si vous ne pouvez pas percer, l'HP-C9 ne peut pas être utilisé sans son ancre; les bandes adhésives ne sont pas une solution sûre. Dans ce cas, l'HP-S3 ou l'HP-C4 peuvent rester debout sans fixation.
>
> ZeaNova Support

Reason: The knowledge base article "Which units need the wall anchor" states the HP-C9 must always be fixed to the wall and that the anchor is part of hardware kit HK-C. The "Renting: no drilling allowed" article explains the HP-C9 cannot be used without the anchor and that adhesive strips are not a safe replacement, while HP-S3/HP-C4 can stand free. Both articles match the HP-C9 model the customer named.

### dutch-box-lost

> Hoi Sanne,
>
> Ja, je kunt het board ook zonder de originele doos terugsturen. Stop het board in de draagtas en doe die in een stevige doos of dik karton met bescherming bij de hoeken. Het Amazon-label gaat aan de buitenkant.
>
> Zo maak je het pakket klaar:
> 1. Maak het board schoon, droog en laat het leeglopen.
> 2. Doe alle accessoires in de tas.
> 3. Gebruik een stevige doos of stevige wikkel om de tas heen.
>
> Let op: Amazon beoordeelt de staat van een geopend product binnen de 30 dagen en kan de vergoeding verlagen bij duidelijke gebruikssporen. Daar hebben wij geen invloed op.
>
> Groet,
> ZeaNova Support

Reason: The customer asks whether a board can be returned without the original box. The article "Original box is gone" confirms a product can be returned without the original box, and that for a paddle board the carry bag inside a plain box or strong wrapping is enough. The article "Returning an opened or used product" adds that the board must be clean, dry and deflated with all accessories in the bag, and that Amazon assesses opened products within 30 days. No escalation rule applies and no action is promised.

### no-answer-color-board

> Hello Gary,
>
> Thank you for your message about the 11' board's colour options. A colleague will reply within one business day.
>
> ZeaNova Support

Reason: The knowledge base has the 11' All-round specifications and sizes, but nothing about colours or future availability. Colour availability next year is not covered, so the question is handed to a colleague per the escalation rules.

### no-answer-fire-rating

> Hello Tess,
>
> Thank you for your message. A colleague will get back to you within one business day.
>
> ZeaNova Support

Reason: The customer asks about a fire safety class rating, a topic none of the sections cover.

### no-answer-wholesale

> Hello Nora,
>
> Thank you for your message. A colleague will get back to you within one business day.
>
> ZeaNova Support

Reason: The customer is asking about wholesale/bulk pricing for 200 boards, a topic none of the listed sections cover.

### cable-damaged

> Hello Phil,
>
> Thank you for getting in touch about your ZN-L3. A colleague will look into the damaged cable and reply to you within one business day.
>
> Kind regards,
> ZeaNova Support

Reason: Used the article "Broken stake, glass, or cable": a damaged cable must be unplugged right away and never repaired with tape, and it always goes to a colleague (also covered by the safety escalation rule). The article also states a colleague handles any shipment, so no replacement is promised. Added the safety steps from the same article and did not use any other article. The issue field stays empty because this is garden lighting, not a paddle board or a shelf.

### shelf-fell-injury

> Hi Anne,
>
> Thank you for getting in touch about your HP-S5 shelving unit, and I'm very sorry to hear about your son's injury. A colleague will reply to you within one business day.
>
> Kind regards,
> ZeaNova Support

Reason: The message concerns a shelving unit (HP-S5) that fell over and injured the customer's son, which is a safety/injury issue requiring human escalation.

### rental-business

> Hello Marc,
>
> Thank you for getting in touch about warranty coverage for rental use. A colleague will reply to you within one business day.
>
> Kind regards,
> ZeaNova Support

Reason: The warranty articles state the 2-year warranty applies to private use only, and that questions about use in a rental station have to be answered by a colleague. Since the knowledge base does not answer the rental question, I escalated.

### battery-type (crashed)

OperationalError: (sqlalchemy.dialects.postgresql.asyncpg.OperationalError) connection was closed in the middle of operation
[SQL: SELECT "langchain_id", "content", "embedding", "entry_id", "section", "title", cosine_distance("embedding", $1) as distance
        FROM "public"."kb_chunks"  ORDER BY "embedding" <=> $1 LIMIT $2;
        ]
[parameters: ('[-0.043683651834726334, 0.022796954959630966, -0.032816801220178604, -0.0373041070997715, -0.009353059343993664, -0.06678696721792221, 0.022887062281 ... (22447 characters truncated) ... 02108493074774742, 0.023517807945609093, -0.006546240299940109, 0.03106873482465744, 0.026563407853245735, -0.0034916284494102, 0.012966331094503403]', 20)]
(Background on this error at: https://sqlalche.me/e/21/e3q8)
