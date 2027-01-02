// PG Store catalogue. One item per line: number|name|price in naira|description (optional).
// The number is the item's permanent id (pg1, pg2, …): never reuse or renumber it. New items take the next free number.
// Prices must match the `products` table in Supabase, which is what customers are charged.
const SECTIONS: [section: string, emoji: string, lines: string][] = [
  ['Bakery', '🍞', `
1|Treos bread - bokku (unsliced)|1400
2|Superchefs sweet bread (sliced)|1900
3|Superchefs sweet bread (unsliced)|1900
4|Golden Penny multi-purpose wheat baking flour|2050
5|Baking flour - paint (unbranded)|5100
6|Baking flour - half paint (unbranded)|2600
7|Baking soda|2500
`],
  ['Quick Fix Combos', '🍱', `
8|Noodle fix combo|1550|2 Indomie noodles 70g, 2 eggs and a portion of Cameroon pepper
9|Morning starter combo|1750|Treos bread 800g, Milo sachet and Dano milk sachet
10|Bread and eggs combo|3000|Treos bread 800g and eggs by 6
11|Bread and coffee combo|1650|Treos bread 800g and Nescafé 3-in-1 sachet 25g
`],
  ['Beverages & Dairy', '🥛', `
12|Dano Cool cow milk powder sachet 14g|200
13|Nescafé Original 3-in-1 sachet 25g|300
14|Nestlé Milo Activ-Go sachet 20g|300
15|Peak full cream instant milk powder sachet 14g|300
16|Nescafé Classic tin 50g|6500
17|Nature Sip parfait 400ml|4500
18|Hollandia evaporated milk 190g|1350
19|Three Crowns powdered milk refill 320g|4300
20|Dangote sugar 250g|700
21|Dano full cream milk powder 350g|6750
22|Ovaltine refill 350g|4700
23|Dano milk roll|3200
24|Hollandia evaporated milk 50g - roll (8pcs)|2500
25|Three Crowns instant filled milk powder sachet (1 roll)|1700
26|Milo (1 roll)|2500
27|Nescafé Original 3-in-1 roll (10pcs)|2300
28|Cadbury hot chocolate 3-in-1 30g|450
29|Dano UHT full cream milk 3.5% fat 1L Tetrapack|4200
30|Président Ambassador butter unsalted 200g|11500
31|Emborg cheese triangles 140g|7000
32|Dios Dlite Greek yogurt unsweetened 500ml|4550
33|Emborg salted butter 200g|9950
34|Lurpak butter unsalted 200g|8450
35|Habib yoghurt 550ml|4000
36|L&Z yoghurt 500ml|4000
37|Farmfresh strawberry yoghurt 500ml|3400
38|Hollandia evaporated milk 60g|650
39|Hollandia evaporated milk full cream 120g|1000
40|FanIce ice cream vanilla 120ml|700
41|Supreme ice cream strawberry 120ml|660
42|FanIce ice cream chocolate 120ml|700
43|Fresh Yo yoghurt strawberry 375ml|800
44|Fresh Yo yoghurt sweetened 375ml|800
45|Frosty Bite Fantasy peanut crunch|1950
46|Frosty Bite Fantasy strawberry|1950
47|Frosty Bite Fantasy vanilla dipped|1950
48|Dudu yoghurt 500ml|1000
49|Supreme ice cream vanilla 220ml|1400
50|FanIce ice cream 250ml|1810
51|Cedaa yoghurt pineapple 500ml|1500
52|Cedaa yoghurt unsweetened 500ml|1500
53|Peak evaporated milk full cream 150ml|1600
54|Zayith yogurt 250ml|2700
55|Habib Greek yogurt sweetened 550g|3510
56|Nescafé Malty 3-in-1 x10 250g|3200
57|L&Z yoghurt sweetened 1000ml|4100
58|Bournvita chocolate 380g|4250
59|Mich & Kay Greek yoghurt sweetened 500ml|5600
60|Ovaltine malted refill 350g|4300
61|Mich & Kay Greek yogurt unsweetened 400ml|5500
62|Cadbury hot chocolate 450g|6200
63|Zayith rich & velvety Greek yogurt sweetened 500ml|10500
64|Yoghurt sweetened parfait 350ml|5000
65|Fresh and Fresh country parfait|4150
66|Zayith rich & velvety Greek yogurt unsweetened|6700
67|Habib unsweetened yoghurt 550ml|6650
68|Dios Dlite Greek yogurt 500ml|5990
69|Go-Slo salted caramel ice cream 320ml|7200
70|Go-Slo cookies & cream ice cream 460ml|8500
71|Go-Slo chocolate & almond ice cream 460ml|8000
72|Zayith rich & velvety Greek yogurt sweetened low fat 1L|11300
73|Nescafé Gold Blend 95g|14500
74|Peak milk sachet 800g|14150
75|Twinings English Breakfast tea 200g|30000
76|Frosty Bite ice cream chocolate 150ml|3550
77|Dangote sugar 500g|1300
78|Dangote sugar 1kg|3400
79|St Louis cube sugar|3400
80|Milo 800g|8000
81|Nestlé Milo refill 400g|4000
82|Greek yoghurt (unsweetened)|3800
`],
  ['Snacks & Confectionery', '🍪', `
83|Minimie chin chin snack pack 40g|200
84|McVitie's Digestive multigrain biscuits|300
85|Mars chocolate 50g|1650
86|So Yummy caramel popcorn|350
87|Mentos Ice chewing gum peppermint|550
88|Fun Snax popcorn sweetened 70g|1150
89|Loacker Classic Cremkakao 125g|6520
90|Chic Choc banana flavoured biscuit 26g|170
91|Cheese balls (Niksnacks)|550
92|McVitie's dark sandwich cream 44g|300
93|Munch It hot chilli crunchy snacks 25g|250
94|Pringles Original chips 165g|4500
95|Minimie chin chin snack pack 100g|500
96|Roystar Original chips 165g|2950
97|Roystar sour cream & onion chips 165g|3000
98|Chic Choc Choco cookies 26g|200
99|Maryland cookies classic|2600
100|Maryland cookies choc chip & coconut 136g|2600
101|McVitie's all butter shortbread 100g|2000
102|McVitie's choco chip cookies 135g|2750
103|Coaster quality biscuits|150
104|McVitie's Hobnobs biscuit 45g|400
105|Gratia chin chin flakes 45g|400
106|Munch It cheesy stix crunchy snacks 30g|250
107|Chupa Chups Bites 20g|300
108|Snickers chocolate 50g|2950
109|Skittles fruits flavour 38g|1600
110|Munch It sour cream & onion snack 30g|250
111|Mentos chewy dragees rainbow 37.8g|450
112|Munch It corn pops crunchy snacks 30g|250
113|Alpenliebe chewy caramel flavoured candy 6g|100
114|Nestlé KitKat chocolate 4 fingers 41.5g|3250
115|Clorets chewing gum original mint|300
116|Chupa Chups Bites 56g|850
117|Fox's Fabulous milk chocolate cookies|4350
118|Maltesers chocolate 37g|2450
119|Mentos White fresh chewing gum sugar free 156.6g|400
120|Nutzy crispy peanut snack 400g|2550
121|Pringles Texas BBQ sauce 165g|4500
122|Fantastik popcorn|300
123|Bounty chocolate 57g|1850
124|Chupa Chups Bites 8 belts 57g|850
125|Pure Bliss milk cream wafers 21g|150
126|McVitie's all butter shortbread 40g|700
127|Fox's Chunkie cookies triple chocolate 175g|4350
128|Fox's Fabulous white chocolate cookies 175g|4350
129|Chic Choc vanilla flavoured biscuit 26g|150
130|McVitie's crackers biscuit 25g|300
131|McVitie's Rich Tea biscuits 25g|350
132|McVitie's crackers biscuit 300g|2050
133|McVitie's Rich Tea biscuits 300g|2200
134|Pringles sour cream & onion chips 165g|4500
135|Cadbury Dairy Milk chocolate 180g|7550
136|Maryland Chunkies cookies double choc 144g|3550
137|Noel Super 2 biscuit chocolate 600g|6000
138|Tom Tom classic 180g|1250
139|Tom Tom fresh lime flavoured candy 40s 128g|1250
140|Reelfruit dried mango 50g|2050
141|Reelfruit fruit & nut mix 50g|2300
142|Noel Super 2 strawberry cookies biscuit 600g|4900
143|Yale Cabin sweetened biscuits 450g|1350
144|Pringles Hot & Spicy chips 165g|4500
145|Beloxxi cream crackers 40g|250
146|Beloxxi crackers biscuits per carton|4700
147|Beloxxi luxury cream crackers 90g|460
148|Coaster biscuit carton (72pcs)|5500
149|Kemps cream crackers|250
150|Noel Super 2 lemon cookies biscuit 600g|6000
151|Noel Super 2 vanilla cookie|6000
152|Pure Bliss milk cookies 46g|200
153|Tuc crackers original 100g|2100
154|Fun Snax cheese balls family pack 50g|250
155|Fun Snax cheese balls party pack 90g|1150
156|Greenco ripe plantain chips 270g|5700
157|Greenco ripe plantain chips|7500
158|Kilishi (beef jerky) 100g|4700
159|Minimie chin chin snack jar 900g|4500
160|Famous Amos chocolate chips 56g|1650
161|Haribo Supermix|3300
162|Kopiko coffee sweet 50pcs|2850
163|Toblerone Swiss dark chocolate 100g|4700
164|Loacker Classic Alpine Milk 125g|7500
165|Loacker Classic Napolitaner 125g|6500
166|Loacker Classic Vanilla 125g|6500
167|Pringles Original 19g|2500
168|Pringles Hot and Spicy 19g|2500
169|Pringles Sour Cream 19g|2500
`],
  ['Staples', '🍚', `
170|Indomie onion flavour 70g|400
171|Eggs by 6|1800
172|Docanned Star sardines 125g|1200
173|Blue Band Original 250g|1200
174|Indomie chicken flavour 70g|370
175|Golden Penny spaghetti 500g|1200
176|Crayfish (blended)|1700
177|Ginger garlic powder|250
178|Dangote salt 250g|350
179|Barilla spaghetti 500g|4300
180|Indomie chicken pepper soup 70g|370
181|Eggs by 12|3600
182|Blue Band Original 450g|5900
183|Bama mayonnaise big|7000
184|Mangrove sardine|1400
185|Rice (long grain) - derica|2300
186|Rice (medium grain) - derica|2100
187|Olo drum beans (derica)|1700
188|Oloyin beans (derica)|1700
189|Ijebu garri (derica)|900
190|Golden Penny spaghettini 500g|1200
191|Golden Penny pasta twist 500g|1500
192|Power Oil sachet|550
193|Barilla pasta classic spaghetti|4500
194|Ayoola poundo yam 0.9kg|4300
195|Indomie onion super pack 120g|890
196|Eggs by 15|4300
197|Supreme instant noodles tasty chicken 70g|350
198|Blue Band spread low fat 250g|2150
199|Palm oil (half bottle)|1400
200|Power Oil 75cl|3950
201|Mamador oil 900ml|4500
202|Kings Oil 750ml|3950
203|Barilla pasta penne rigate 500g|5500
204|Ayoola beans flour 0.9kg|6150
205|Golden Penny semovita 500g|1800
206|Rice (long grain) paint|11000
207|Indomie onion chicken Hungry Man size 180g|1250
208|Eggs by 24|7200
209|Knorr chicken cubes 400g|2300
210|Minimie instant noodles chicken flavour 70g|250
211|Supreme instant noodles tasty chicken 120g|450
212|Blue Band spread 450g|3500
213|Mamador butter spread 250g|1450
214|Indomie chicken flavour 70g (carton)|11500
215|Golden Penny spread 250g|2000
216|Indomie onion flavour 70g (carton)|12000
217|Palm oil (per bottle)|2300
218|Power Oil 1.4L|8200
219|Mamador oil 2.5L|14000
220|Kings Oil 1L|4950
221|Groundnut oil (half bottle)|1700
222|Crown spaghetti slim|1200
223|Barilla pasta farfalle 500g|9150
224|Ayoola plantain flour 0.9kg|6150
225|Golden Penny semovita 1kg|1800
226|Honeywell semolina 1kg|2000
227|Mama Gold semolina 1kg|1700
228|Aeroplane basmati rice 1kg|6000
229|Indomie Oriental fried noodles 70g|400
230|Oloyin beans (paint size)|11200
231|Eggs by 30|8200
232|Titus sardine 125g|2550
233|Olo drum beans (paint)|11200
234|Blue Pearl sardine 125g|1400
235|Casa sardines 125g|1600
236|Estus sardines 125g|1525
237|Napa sardine 90g|2010
238|Geisha mackerel 155g|1450
239|Original Exeter corned beef 198g|4900
240|Napa Valley corned beef 200g|3700
241|Gino party jollof tomato mix 50g|280
242|Tasty Tom jollof mix 70g|250
243|De Rica tomatoes|260
244|Crayfish (unblended)|1700
245|Chilli pepper ata gigun|250
246|Maggi Star 400g|2050
247|Honeywell noodles chicken flavour 70g|240
248|Minimie party jollof flavour noodles 70g|300
249|Blue Band spread 900g|5050
250|Mamador butter spread 450g|2000
251|Golden Penny spread 450g|2000
252|Simas margarine 250g|1350
253|Kings cooking margarine 250g|1100
254|Devon King's margarine 250g|1250
255|Palm oil (2 bottles)|5600
256|Power Oil 3L|15000
257|Mamador oil 3.5L|18000
258|Kings Oil 5L|19800
259|Groundnut oil (1 bottle)|3400
260|Sunola soya oil 1L|8800
261|Tropical Sun pure sunflower oil 1L|7650
262|Banga palm fruits extract 400g|5000
263|Hungry Jack pancake and waffle mix 907g|8000
264|Mama Doc pancake mix 500g|6300
265|Crown Premium spaghetti 500g|1200
266|Ijebu garri (paint)|3400
267|Heinz classic mayonnaise 940g|10000
268|Bama mayonnaise 226ml|1950
269|Frolic salad cream 250ml|1700
270|Heinz salad cream original 285g|2850
271|Frolic tomato ketchup 300g|2050
272|Rice stick vermicelli 400g|2850
273|Heinz ketchup|10000
274|Jago low fat mayonnaise 443ml|2100
275|Laziz mayonnaise big|3300
276|Whippy light mayonnaise|1500
277|Alfa tomato ketchup 340g|4600
278|Nutzy chocolate peanut butter 510g|5100
279|Nutzy extra crunchy peanut butter 510g|4500
280|Heinz baked beans 200g|950
281|Sunripe baked beans 200g|1700
282|Heinz baked beans 415g|1850
283|Sunripe sweet corn 185g|1950
284|Green Giant sweet corn 340g|1400
285|Sunripe whole sweetcorn 340g|2500
286|Macedoine mixed vegetables 400g|1800
287|Farrows giant marrowfat peas 300g|2500
288|Blue Pearl coconut milk 400ml|2150
289|Bragg organic apple cider vinegar 473ml|15000
290|Bonita spaghetti 500g|1500
291|Auntie B pasta spaghetti|1000
292|Mama's Pride spaghetti|1015
293|Rice (medium grain) paint|8800
294|Simply spaghetti 500g|2000
295|Simply penne pasta 500g|3200
296|Barilla pasta linguine|4500
297|Super Chef egg noodles 400g|5500
298|Tomato paste Tasty Tom 70g|350
299|Ayoola potato flour 450g|4200
300|Bean flour (moi moi/akara) 500g|2700
301|Sunripe coconut milk|2500
302|Golden Penny semovita 2kg|5050
303|Honeywell semolina 2kg|4000
304|Honeywell wheat 1kg|1500
305|Mama Gold semolina 2kg|3500
306|Aeroplane basmati rice 5kg|21750
307|Tropical Sun brown basmati rice 2kg|17300
308|Tropical Sun golden sella basmati rice 5kg|19800
309|Royal Stallion long grain rice 5kg|8000
310|Big Bull rice 25kg|32000
311|Indomie instant jollof chicken flavour 70g|530
312|Mama's Pride parboiled rice 1kg|1600
`],
];

export const PG_STORE_PRODUCTS = SECTIONS.flatMap(([c, e, lines]) =>
  lines.trim().split('\n').map((line) => {
    const [num, n, price, d] = line.split('|');
    return { id: `pg${num}`, s: 'pg-store', c, n, d, p: Number(price), e };
  }),
);
