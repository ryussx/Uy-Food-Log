/* Philippine Food Composition Tables (PhilFCT), DOST-FNRI, via github.com/nedpals/fct-fnri-api. id|name|cal per g|protein g per g.
   Calories = 4 x protein + 9 x fat + 4 x carbohydrate, which matches FNRI's published figures. */
(function (r) { r.DB_FNRI = `A001|Corn grits, white (Mais, durog, puti)|3.567|0.083
A002|Corn grits, yellow (Mais, durog, dilaw)|3.504|0.077
A003|Corn on cob, white (Mais sa busal, puti)|1.484|0.044
A004|Corn on cob, yellow (Mais sa busal, dilaw)|1.727|0.044
A005|Corn on cob, yellow, boiled (Mais sa busal, dilaw, nilaga)|1.668|0.033
A006|Cornmeal, white (Mais, giniling, puti)|3.526|0.076
A007|Cornmeal, yellow (Mais, giniling, dilaw)|3.708|0.085
A008|Job's tears grain (Adlay/Tigbe butil)|3.681|0.131
A009|Millet, glutinous|3.529|0.103
A010|Rice bran (Darak)|3.158|0.078
A011|Rice, glutinous, parboiled, flattened (Pinipig)|3.402|0.043
A012|Rice, milled, glutinous (Bigas, malagkit)|3.552|0.069
A013|Rice, milled, glutinous, milled with water (Bigas, malagkit, galapong)|2.101|0.044
A014|Rice, undermilled (Brown rice/Pinawa)|3.628|0.081
A015|Rice, undermilled, glutinous, purple (Bigas, malagkit, pirurutong)|3.58|0.087
A016|Rice, undermilled, glutinous, purple, boiled (Bigas, malagkit, pirurutong, sinaing)|1.244|0.024
A017|Rice, undermilled, red (Bigas, mapula)|3.581|0.075
A019|Rice, well-milled (Bigas, maputi)|3.557|0.074
A020|Rice, well-milled, boiled (Bigas, maputi, sinaing)|1.29|0.021
A021|Rice, well-milled, fried (Bigas, maputi, sinangag)|1.872|0.026
A022|Rice-corn mixture (1:1) (Bigas-mais pinaghalo (1:1))|3.662|0.075
A023|Rice-corn mixture (1:1), boiled (Bigas-mais pinaghalo (1:1), sinaing)|0.955|0.022
A024|Sorghum (Batad/Batag, butil)|3.815|0.095
A025|Sorghum, boiled (Batad/Batag, butil, nilaga)|1.498|0.035
A026|Ampaw, pinipig|3.92|0.031
A027|Ampaw, rice|3.853|0.045
A028|Bicho-bicho (Bitsu-bitso)|3.764|0.074
A029|Biscuit, cocohoney|4.531|0.07
A030|Bread, with margarine & sugar filling (Spanish bread)|3.708|0.093
A031|Bread, brown|3.129|0.121
A032|Bread, cheese roll|3.423|0.101
A033|Bread, cinnamon roll|3.867|0.091
A034|Bread, hotdog roll|3.202|0.102
A035|Bread, toasted, with margarine-sugar topping (Biscocho)|4.122|0.093
A036|Bread, mung bean loaf (Munggo bread)|3.519|0.135
A037|Bread, pan de bonete|3.288|0.123
A038|Bread, pan de coco|3.488|0.092
A039|Bread, pan de leche|3.23|0.105
A040|Bread, pan de limon|3.211|0.106
A041|Bread, pan de monay|3.182|0.106
A042|Bread, pan de sal|3.298|0.101
A043|Bread, raisin|2.946|0.094
A044|Bread, rye|3.039|0.121
A045|Bread, sweet roll (Ensaymada)|3.258|0.086
A046|Bread, sweet roll with mung bean filling (Ensaymada, may munggo)|3.073|0.096
A047|Bread, toasted (Toast/Tinapay, tostado)|3.493|0.112
A048|Bread, white, loaf (American loaf/Pan Amerikano)|3.291|0.097
A049|Bunuelos|4.968|0.095
A050|Cake, angel food|2.623|0.072
A051|Cake, banana|3.31|0.054
A052|Cake, butter|3.988|0.028
A053|Cake, cheese cupcake|4.1|0.056
A054|Cake, chiffon|3.324|0.072
A055|Cake, chocolate|3.73|0.056
A056|Cake, cream-filled roll|3.659|0.092
A057|Cake, fruit|3.65|0.05
A058|Cake, jelly roll (Pianono)|3.26|0.053
A059|Cake, kababayan|3.607|0.063
A060|Cake, mamon|3.683|0.054
A061|Cake, mamon, toasted|4.159|0.104
A062|Cake, marshmallow roll|3.375|0.065
A063|Cake, mocha roll|3.526|0.067
A064|Cake, pineapple roll|2.545|0.035
A065|Cake, sponge|3.057|0.082
A066|Chips, cheese flavor|4.885|0.072
A067|Chips, corn, barbecued flavor|5.347|0.065
A068|Chips, corn, nacho cheese flavor|5.284|0.075
A069|Chips, corn, natural flavor|5.267|0.059
A070|Chips, corn-potato based, cheese flavor|5.402|0.031
A071|Chips, corn, taco & barbecued flavor|5.274|0.042
A072|Chips, corn, taco flavor|5.146|0.068
A073|Chips, fish crackers|4.562|0.05
A074|Chips, fish kroepeck|5.022|0.04
A075|Chips, prawn crackers|4.419|0.068
A076|Chips, prawn crackers, flvrd|5.434|0.039
A077|Chips, shrimp crackers|4.62|0.06
A078|Chips, shrimp kroepeck|4.932|0.073
A079|Chips, squid crackers|4.336|0.074
A080|Chips, sticks, onion flavor|5.144|0.054
A081|Chips, tortilla, barbecued flavor|4.893|0.072
A082|Chips, tortilla, nacho cheese flavor|4.96|0.074
A083|Cookies, apas|3.877|0.054
A084|Cookies, arrowroot (Uraro/Araro cookies)|4.165|0.011
A085|Cookies, assorted|4.421|0.062
A086|Cookies, brownies|4.172|0.074
A087|Cookies, butter|5.081|0.083
A088|Cookies, camachili|4.434|0.078
A089|Cookies, gem (Iced gem cookies)|4.257|0.11
A090|Cookies, jacobina special|4.493|0.07
A091|Cookies, lady finger (Brohas)|3.877|0.086
A092|Cookies, marie|4.209|0.081
A093|Cookies, ogoy-ogoy|4.406|0.083
A094|Cookies, otap|4.623|0.101
A095|Cookies, pasencia (Pacencia/Paciencia)|3.969|0.069
A096|Cookies, pili nut|5.315|0.066
A097|Cookies, pilipit|4.702|0.067
A098|Cookies, polvoron|4.776|0.052
A099|Cookies, sandwich type, chocolate-filled (Biskwit, may palaman na tsokolate)|5.153|0.057
A100|Cookies, sandwich type, cream-filled|4.724|0.059
A101|Cookies, vanilla wafer, chocolate-coated|5.102|0.054
A102|Cookies, wafer|5.045|0.046
A103|Corn flakes, enr|3.87|0.082
A104|Corn pudding (Maja blanca)|1.487|0.013
A105|Corn pudding, with grtd coconut topping (Maja blanca, may niyog)|1.87|0.01
A106|Corn pudding, maja, yellow (Maja, mais)|1.265|0.011
A107|Corn pudding, maja, yellow with grtd coconut topping (Maja, mais, may niyog)|1.505|0.018
A108|Corn, fried, seasoned (Kornik)|4.83|0.085
A109|Corn, whole kernel, canned (Mais butil, de lata)|0.704|0.013
A110|Cornstarch|3.699|0.003
A111|Cracker, egg (Galyetas de patatas)|4.221|0.15
A112|Cracker, graham, honey-flavor|4.229|0.08
A113|Cracker, plain|4.821|0.075
A114|Cracker, salted|4.795|0.096
A115|Cracker, salted, round|5.047|0.072
A116|Cream puff|2.927|0.054
A117|Curls, barbecued flavor|4.551|0.078
A119|Curls, cheese flavor|4.47|0.076
A121|Curls, prawn flavor|4.826|0.072
A122|Curls, shrimp flavor|4.19|0.066
A124|Doughnut, fried, with sugar (Donut, prito, may asukal)|4.311|0.075
A125|Gurgurya|5.149|0.067
A126|Hominy (Binatog)|1.262|0.03
A127|Hopyang baboy|4.143|0.05
A128|Hopyang Hapon|3.517|0.087
A129|Hopyang munggo|3.832|0.065
A130|Karyoka (Carioca)|3.585|0.042
A131|Lohuwa, peanut|5.004|0.169
A132|Lohuwa, rice|4.148|0.034
A133|Lohuwa, sesame seed|4.727|0.107
A134|Noodles, mung bean starch (Sotanghon)|3.446|0.002
A135|Noodles, mung bean starch, boiled (Sotanghon, nilaga)|0.781|0
A136|Noodles, rice, fideos (Fideos)|3.568|0.096
A137|Noodles, rice (Bihon)|3.533|0.027
A138|Noodles, rice, boiled (Bihon, nilaga)|1.15|0.005
A140|Noodles, wheat, canton, dry (Canton)|4.872|0.128
A141|Noodles, wheat, mami, fresh (Mami, sariwa)|0.726|0.068
A142|Noodles, wheat, instant, with flavor (Mami, instant, may pampalasa)|4.329|0.104
A143|Noodles, wheat, instant, with flavor, fortified (Mami, instant, may pampalasa,fortified)|4.647|0.092
A144|Noodles, wheat, thin (Misua/Miswa)|3.435|0.122
A145|Noodles, wheat, thin, boiled (Misua/Miswa, nilaga)|0.997|0.009
A146|Noodles, wheat, miki, dry (Miki, tuyo)|4.724|0.124
A147|Noodles, wheat, miki, dry, boiled (Miki, tuyo, nilaga)|1.097|0.017
A148|Oatmeal, instant|3.939|0.1
A149|Oats, quick-cooking|4.227|0.114
A150|Oats, quick-cooking, cooked|0.603|0.016
A151|Pancake (Hotcake)|2.692|0.084
A152|Pasta, macaroni|3.53|0.143
A153|Pasta, spaghetti|3.611|0.124
A154|Pasta, spaghetti, boiled|1.561|0.055
A155|Popcorn and peanuts, sweetened|4.468|0.051
A156|Popcorn, salted|4.71|0.067
A157|Popcorn, sweetened|4.426|0.04
A158|Pretzel, chocolate-coated|4.75|0.081
A159|Pretzel, sweetened|4.415|0.085
A160|Pudding, pineapple|2.681|0.047
A161|Pudding, raisin|2.205|0.081
A162|Pudding, vanilla|2.855|0.062
A163|Puffs, barbecued flavor|4.45|0.075
A164|Puffs, cheese flavor|5.025|0.06
A165|Puffs, chicken flavor|4.486|0.068
A166|Puffs, spiced|4.177|0.074
A167|Rice cake (glutinous), bibingka (Bibingka, malagkit)|2.562|0.028
A168|Rice cake (glutinous), biko (Biko/Sinukmani)|2.517|0.022
A169|Rice cake (glutinous), biko, with grtd coconut topping (Biko/Sinukmani, may niyog)|2.464|0.033
A170|Rice cake (glutinous), biko, with purple rice (Biko, may pirurutong)|2.268|0.026
A171|Rice cake (glutinous), Chinese, tikoy (Tikoy)|2.503|0.025
A172|Rice cake (glutinous), Chinese, tikoy, with peanut (Tikoy, may mani)|2.474|0.064
A173|Rice cake, bibingka (Bibingkang galapong)|2.341|0.036
A174|Rice cake, bibingka, with cheese & coconut topping (Bibingkang galapong, may keso at niyog)|2.234|0.028
A175|Rice cake, puto bumbong, purple (Puto bumbong)|2.517|0.035
A176|Rice cake, puto, brown (Puto, brown)|2.061|0.02
A177|Rice cake, puto, white (Puto puti)|2.135|0.028
A178|Rice cake, puto, white, with grtd coconut topping (Puto puti, may niyog)|2.091|0.027
A179|Rice cake, cuchinta (Cuchinta/Kutsinta)|1.664|0.014
A180|Rice cake, cuchinta, with grtd coconut topping (Cuchinta/Kutsinta, may niyog)|1.648|0.016
A181|Rice flour (Arina, bigas)|3.583|0.076
A182|Rice flour prepared, tamales (Tamales)|1.005|0.013
A183|Rice gruel, thin (Lugaw, malabnaw)|0.711|0.014
A184|Rice prepared (glutinous), butse, with mung bean filling (Butse/Buchi, munggo)|3.292|0.064
A185|Rice prepared (glutinous), butse, with sweet potato filling (Butse/Buchi, kamote)|3.102|0.056
A186|Rice prepared (glutinous), kalamay, with coconut curd topping (Kalamay, may latik)|2.084|0.027
A187|Rice prepared (glutinous), kalamay, with yam (Kalamay, ube)|1.783|0.022
A188|Rice prepared (glutinous), palitaw (Palitaw)|2.056|0.026
A189|Rice prepared (glutinous), palitaw, with grtd coconut & sugar (Palitaw, may niyog at asukal)|2.129|0.026
A190|Rice prepared (glutinous), sapin-sapin (Sapin-sapin)|1.292|0.011
A191|Rice prepared (glutinous), suman sa ibos (Suman sa ibos)|1.707|0.031
A192|Rice prepared (glutinous), suman, lye-treated (Suman sa lihiya)|1.908|0.032
A193|Rice prepared (glutinous), suman, with grtd coconut topping (Suman maruwekos, may niyog)|2.112|0.026
A194|Rice prepared (glutinous), tupig (Tupig)|3.002|0.036
A195|Rice prepared, espasol (Espasol)|3.116|0.04
A196|Rice water, cooked, thin (Am, malabnaw)|0.174|0.001
A197|Rice, crispies|3.726|0.03
A198|Rice-bread prepared, toasted, puto seko (Puto seko)|3.882|0.06
A199|Rice-bread prepared, toasted, puto seko, with grtd coconut (Puto seko, may niyog)|4.023|0.044
A200|Spring roll wrapper, plain (Balat ng lumpia/Lumpia wrapper)|3.157|0.106
A201|Wheat flour, all-purpose (Arina, trigo, all-purpose)|3.524|0.126
A202|Wheat flour, all-purpose, enr, bleached (Arina trigo, all-purpose, enr, pinaputi)|3.772|0.11
A203|Wheat flour, cake flour, enr, bleached (Arina trigo, cake, enr, pinaputi)|3.697|0.089
A204|Instant noodles, chicken flavor, raw|4.287|0.105
A205|Instant noodles, chicken flavor, cooked|0.481|0.013
B001|Cassava (Kamoteng kahoy/Balinghoy)|1.454|0.006
B002|Cassava, boiled (Kamoteng kahoy/Balinghoy, nilaga)|1.109|0.004
B003|Cassava, yellow (Kamoteng kahoy/Balinghoy, dilaw)|1.554|0.007
B004|East Indian arrowroot (Yabyaban)|1.437|0.031
B005|East Indian arrowroot, boiled (Yabyaban, nilaga)|0.882|0.031
B006|Palauan (Galiang/Swamp taro)|1.53|0.005
B007|Potato (Patatas)|0.777|0.024
B008|Potato, boiled (Patatas, nilaga)|0.625|0.017
B009|Sweet potato, purple (Kamote, murado)|1.252|0.006
B010|Sweet potato, purple, boiled (Kamote, murado, nilaga)|1.222|0.006
B011|Sweet potato, white (Kamote, puti)|1.045|0.007
B012|Sweet potato, white, boiled (Kamote, puti, nilaga)|1.26|0.004
B013|Sweet potato, yellow (Kamote, dilaw)|1.352|0.011
B014|Sweet potato, yellow, boiled (Kamote, dilaw, nilaga)|1.275|0.005
B015|Taro (Gabi)|1.414|0.023
B016|Taro, boiled (Gabi, nilaga)|1.045|0.015
B017|White spot arum (Pongapong)|0.61|0.031
B018|Yam, Luzon (Pakit/Kamangeg)|0.993|0.025
B019|Yam, nami (Nami/Asiatic bitter yam)|1.051|0.023
B020|Yam, purple (Ubi/Ube)|0.974|0.017
B021|Yam, purple, boiled (Ubi/Ube, nilaga)|0.765|0.007
B022|Yam, spiny (Tugi/Lesser yam)|1.411|0.01
B023|Yam, spiny, boiled (Tugi/Lesser yam, nilaga)|0.688|0.004
B024|Yautia (Gabing Cebu)|1.217|0.008
B025|Arrowroot starch (Uraro starch)|3.505|0.001
B026|Cassava cake, bibingka (Kamoteng kahoy, bibingka)|1.807|0.004
B027|Cassava flour (Kamoteng kahoy, arina)|3.619|0.011
B028|Cassava fritter (Kamoteng kahoy, maruya)|3.596|0.007
B029|Cassava pudding (Kamoteng kahoy, budin)|2.029|0.012
B030|Cassava, mashed, with sugar & marg (Kamoteng kahoy, linupak)|1.829|0.004
B031|Cassava, suman (Kamoteng kahoy, suman)|2.102|0.005
B032|East Indian arrowroot starch (Yabyaban starch)|3.481|0.001
B033|Potato chips, cheese flavor|5.56|0.062
B034|Potato, French-fried (French fries)|3.28|0.037
B035|Tapioca starch ball (Sago/Tapioca pearl)|3.411|0.004
B036|Tapioca starch ball, boiled (Sago, nilaga/Tapioca pearl, boiled)|0.83|0
B037|Sweet potato, with sugar, fried (Kamote cue)|2.389|0.011
B038|Yam, nami, brined (Nami, inasnan)|0.658|0.01
B039|Yam, nami, dried (Nami, tuyo)|3.512|0.066
B040|Yam, purple, pudding (Ubi, maja)|1.872|0.012
B041|Yam, purple, pudding,with grtd coconut topping (Ubi, maja, may niyog)|1.912|0.017
B042|Yacon tuber, raw (Peruvian ground apple)|0.349|0.004
B043|Sweet potato, orange|1.207|0.011
C002|Cashew nut, roasted (Kasuy, binusa)|6.026|0.192
C003|Chestnut, roasted (Kastanyas, binusa)|2.564|0.05
C004|Chickpea, dried (Garbansos/Garbanzo, tuyo)|3.774|0.192
C005|Chickpea, dried, boiled (Garbansos/Garbanzo, tuyo, nilaga)|1.976|0.057
C006|Coconut meat, mature (Niyog, magulang)|3.193|0.039
C007|Coconut meat, very young (Buko, malauhog)|0.421|0.008
C008|Coconut meat, young (Buko, malakanin)|1.017|0.014
C009|Coconut sport (Makapuno)|2.26|0.024
C010|Cowpea seed, dried (Paayap buto, tuyo)|3.583|0.204
C011|Davao wonder bean seed, dried (Mecan pea buto, tuyo)|3.511|0.234
C014|Coastal jack-bean seed, dried (Pataning-dagat buto, tuyo)|3.644|0.241
C015|Coastal jack-bean seed, dried, boiled (Pataning-dagat buto, tuyo, nilaga)|1.695|0.096
C016|Java olive seed, dried (Kalumpang buto, tuyo)|6.03|0.154
C017|Kaatoan bangkal seed, dried|3.392|0.144
C018|Kidney bean seed, black, dried (Abitsuwelas buto, itim, tuyo)|3.743|0.202
C019|Kidney bean seed, black, dried, boiled (Abitsuwelas buto, itim, tuyo, nilaga)|1.174|0.039
C020|Kidney bean seed, red, dried (Abitsuwelas buto, pula, tuyo)|3.475|0.193
C021|Kidney bean seed, red, dried, boiled (Abitsuwelas buto, pula, tuyo, nilaga)|1.381|0.079
C022|Kidney bean seed, white, dried (Abitsuwelas buto, puti, tuyo)|3.535|0.188
C023|Kidney bean seed, white, dried, boiled (Abitsuwelas buto, puti, tuyo, nilaga)|1.415|0.065
C024|Lima bean seed, dried (Patani buto, tuyo)|3.478|0.198
C025|Marang seed, dried (Johey oak, seed)|3.049|0.074
C026|Marang seed, dried, boiled (Johey oak, seed, boiled)|2.376|0.057
C027|Mung bean seed, green, dried (Munggo buto, berde, tuyo)|3.476|0.232
C028|Mung bean seed, green, dried, boiled (Munggo buto, berde, tuyo, nilaga)|1.551|0.11
C029|Mung bean seed, red, dried (Munggo buto, pula, tuyo)|3.466|0.222
C030|Mung bean seed, red, dried, boiled (Munggo buto, pula, tuyo, nilaga)|1.495|0.069
C031|Mung bean seed, yellow, dried (Munggo buto, dilaw, tuyo)|3.646|0.235
C032|Mung bean seed, yellow, dried, boiled (Munggo buto, dilaw, tuyo, nilaga)|1.159|0.072
C033|Negro coffee seed, dried (Balatong aso buto, tuyo/Coffee senna seed, dried)|3.726|0.175
C034|Peanut with shell (Mani, may balat)|4.006|0.174
C035|Peanut with shell, boiled (Mani, may balat, nilaga)|3.148|0.13
C036|Peanut with skin, roasted (Mani, may balok, binusa)|6.211|0.321
C037|Peanut without skin (Mani, walang balok)|6.171|0.258
C038|Peanut without skin, roasted (Mani, walang balok, binusa)|6.294|0.332
C039|Pigeon pea seed, dried (Kadyos buto, tuyo)|3.484|0.212
C040|Pigeon pea seed, dried, boiled (Kadyos buto, tuyo, nilaga)|1.254|0.057
C041|Pili nut (Pili bunga)|6.989|0.142
C042|Rice bean seed, dried (Tapilan buto, tuyo)|3.563|0.184
C043|Sesame seed, dried (Linga, tuyo)|6.423|0.251
C044|Soybean seed, dried (Utaw buto, tuyo)|4.416|0.358
C045|Soybean seed, black, dried (Utaw buto, itim, tuyo)|4.51|0.366
C046|Soybean seed, black, dried, boiled (Utaw buto, itim, tuyo, nilaga)|2.409|0.153
C047|Soybean seed, yellow, dried (Utaw buto, dilaw, tuyo)|4.555|0.358
C048|Soybean seed, yellow, dried, boiled (Utaw buto, dilaw, tuyo, nilaga)|2.673|0.124
C049|String/Yard long bean seed, dried (Sitaw buto, tuyo)|3.707|0.307
C050|Velvet bean seed, dried|3.783|0.282
C051|Chickpea, canned (Garbansos, de lata)|1.316|0.074
C052|Coconut chip, toasted, sweetened|5.803|0.042
C053|Coconut, cream curd (Latik)|6.2|0.132
C054|Green pea, dried, fried & seasoned (Gisantes, tuyo, prito, tinimpla)|4.683|0.19
C055|Green pea, in brine, canned (Gisantes, de lata)|1.179|0.069
C056|Green pea-corn-peanut mixture, fried|5.113|0.198
C057|Lima bean, fried & seasoned (Patani, prito, may timpla)|5.004|0.244
C058|Peanut butter|6.158|0.254
C059|Peanut butter, chocolate flavor|6.306|0.172
C060|Peanut cracker|5.412|0.23
C061|Soybean cheese, salted (Tahure)|1.174|0.114
C062|Soybean seed, black, fermented (Tausi)|1.432|0.12
C063|Soybean cheese, soft curd (Tofu)|0.89|0.081
C064|Soybean cheese, hard curd (Tokwa)|1.226|0.129
C065|Soybean pudding/ Geerlig's cheese (Taho/Tahu)|0.338|0.029
C066|Soybean pudding/Geerlig's cheese with syrup & tapioca starch ball (Taho/Tahu, may arnibal at sago)|0.621|0.022
C067|Soybean paste, miso (Miso)|1.443|0.13
C068|Soybean seed, yellow, canned, drnd (Utaw, dilaw, de lata)|1.379|0.118
C069|Watermelon seed, dried, salted (Butong pakwan)|5.62|0.402
D001|American black nightshade lvs, raw (Amti dahon)|0.566|0.049
D002|Apat-apat fern lvs, raw (Four leaves clover/Kaya-kayapuan)|1.308|0.076
D003|Aragan lvs, raw (Ricefield waternymph)|0.291|0.012
D004|Asystasia lvs & stems, raw (Asistasia/Philippine violet)|0.609|0.036
D005|Aurora lvs & stems, raw (Three-lobed morning glory)|1.079|0.028
D006|Bago lvs, raw (Spanish joint-fir lvs)|0.911|0.066
D007|Bago lvs, boiled (Spanish joint-fir lvs, boiled)|0.416|0.03
D008|Bago bagin fruit, boiled (Spanish joint-fir, fruit, boiled)|1.592|0.058
D010|Bamboo shoot, raw (Labong)|0.276|0.019
D011|Bamboo shoot, boiled (Labong, nilaga)|0.255|0.012
D012|Banana stem, raw (Ubod ng saging/Banana pith)|0.161|0.008
D013|Banana heart, butuan, raw (Puso, saging, butuan)|0.388|0.016
D014|Banana heart, butuan, boiled (Puso, saging, butuan, nilaga)|0.182|0.009
D015|Bayuno fruit, raw (Binjai)|0.739|0.03
D016|Beet, raw (Remolacha)|0.406|0.017
D017|Beet, boiled (Remolacha, nilaga)|0.449|0.019
D018|Bitter melon/gourd fruit, raw (Ampalaya bunga)|0.226|0.01
D019|Bitter melon/gourd fruit, boiled (Ampalaya bunga, nilaga)|0.186|0.004
D020|Bitter melon/gourd lvs, raw (Ampalaya dahon)|0.342|0.042
D021|Bitter melon/gourd lvs, boiled (Ampalaya dahon, nilaga)|0.502|0.022
D023|Blue pea pod, raw (Pukinggan bunga/Asian pigeonwings pod)|0.676|0.038
D024|Borreria lvs & stems, raw (Siksik parang dahon at tangkay/Slender false buttonweed)|0.678|0.017
D025|Bottle gourd fruit, raw (Upo bunga)|0.197|0.004
D026|Bottle gourd fruit, boiled (Upo bunga, nilaga)|0.16|0.002
D027|Bottle gourd lvs, raw (Upo dahon)|0.434|0.033
D028|Bottle gourd lvs, boiled (Upo dahon, nilaga)|0.223|0.017
D029|Breadfruit fruit, raw (Rimas bunga)|0.653|0.024
D030|Breadnut fruit, raw (Kamansi bunga)|0.547|0.025
D031|Breadnut seed, raw (Kamansi buto)|0.72|0.034
D032|Bulak-bulakan pod, raw|0.681|0.016
D033|Busi-busi lvs, raw|0.544|0.031
D035|Cabbage, green, raw (Repolyo, berde)|0.309|0.016
D036|Cabbage, green, boiled (Repolyo, berde, nilaga)|0.233|0.006
D037|Cabbage, red, raw (Repolyo, pula)|0.322|0.016
D038|Cabbage, red, boiled (Repolyo, pula, nilaga)|0.278|0.009
D039|Carrot, raw (Karot)|0.415|0.011
D040|Carrot, boiled (Karot, nilaga)|0.424|0.011
D041|Cashew, young lvs, raw (Kasuy talbos)|1.13|0.049
D042|Cashew, young lvs, boiled (Kasuy talbos, nilaga)|0.568|0.024
D043|Cassava lvs, raw (Kamoteng kahoy/Balinghoy dahon)|0.83|0.071
D044|Cassava lvs, boiled (Kamoteng kahoy/Balinghoy dahon, nilaga)|0.427|0.034
D045|Cauliflower, raw|0.319|0.021
D046|Cauliflower, boiled|0.27|0.015
D047|Celery lvs & petioles, raw (Baguio celery dahon at tangkay)|0.252|0.012
D048|Celery, Chinese, lvs & petioles, raw (Kinchay dahon at tangkay/Leaf celery)|0.366|0.024
D049|Celery, Chinese, lvs & petioles, boiled (Kinchay dahon at tangkay, nilaga/Leaf celery, boiled)|0.265|0.014
D050|Chayote fruit, raw (Sayote bunga/Vegetable pear fruit)|0.233|0.005
D051|Chayote fruit, boiled (Sayote bunga, nilaga/Vegetable pear fruit, boiled)|0.161|0.003
D052|Chayote lvs, raw (Sayote dahon/Vegetable pear lvs)|0.439|0.046
D053|Chayote lvs, boiled (Sayote dahon, nilaga/Vegetable pear lvs, boiled)|0.21|0.025
D054|Chinese cabbage, raw (Pechay Baguio/Napa cabbage)|0.211|0.017
D055|Chinese cabbage, boiled (Pechay Baguio, nilaga/Napa cabbage, boiled)|0.145|0.01
D056|Coconut cotyledon, raw (Niyog tumbong)|0.674|0.017
D057|Coconut, heart of palm, raw (Niyog ubod)|0.472|0.043
D059|Fragrant manjack lvs, raw (Anonang dahon)|0.607|0.046
D060|Coriander lvs, raw (Cilantro/Wansoy dahon)|0.366|0.03
D061|Cowpea lvs, raw (Paayap dahon)|0.494|0.049
D062|Cowpea lvs, boiled (Paayap dahon, nilaga)|0.296|0.019
D063|Cowpea pod, raw (Paayap bunga)|0.512|0.034
D064|Cowpea pod, boiled (Paayap bunga, nilaga)|0.524|0.028
D065|Cowpea seed, fresh, raw (Paayap buto, sariwa)|0.857|0.051
D066|Crown daisy lvs, raw (Tangó dahon/Garland chrysanthemum lvs)|0.232|0.023
D067|Kutcharitas lvs, green, raw (Calico plant lvs, green)|0.544|0.026
D068|Kutcharitas lvs, red, raw (Calico plant lvs, red)|0.842|0.023
D069|Cucumber, raw (Pipino)|0.157|0.005
D070|East Indian lotus fruit, raw (Baino bunga)|0.803|0.041
D071|East Indian lotus lvs, raw (Baino dahon)|0.46|0.047
D072|East Indian lotus lvs, boiled (Baino dahon, nilaga)|0.276|0.029
D073|Eggplant, raw (Talong/Aubergine)|0.286|0.012
D074|Eggplant, boiled (Talong, nilaga/Aubergine, boiled)|0.245|0.01
D075|Endive lvs, raw (Eskarola dahon)|0.294|0.016
D077|Flowering fern, lvs, raw (Tukod langit dahon/Kamraj lvs)|0.678|0.03
D078|Foetid cassia lvs, raw (Katanda dahon)|0.878|0.044
D079|Fragrant premna lvs, raw (Alagaw dahon)|0.995|0.054
D080|Fragrant premna lvs, boiled (Alagaw dahon, nilaga)|0.527|0.011
D081|Galo fruit, whole, raw|1.654|0.039
D082|Galo pulp, boiled|0.804|0.03
D083|Galo seed, boiled|2.149|0.051
D084|Garlic bulb, raw (Bawang ulo)|1.291|0.07
D085|Garlic lvs, raw (Bawang dahon)|0.502|0.02
D086|Garlic lvs, boiled (Bawang dahon, nilaga)|0.45|0.011
D087|Garlic lvs & bulb, raw (Bawang dahon at ulo)|0.79|0.026
D088|Glynus lvs, raw (Sarsalida/Papait dahon)|0.388|0.037
D089|Guava lvs, raw (Bayabas dahon)|1.312|0.045
D090|Himbaba-o flower, raw (Alokon bulaklak)|0.675|0.063
D091|Himbaba-o flower, boiled (Alokon bulaklak, nilaga)|0.521|0.029
D092|Himbaba-o lvs, raw (Alokon dahon)|0.862|0.058
D093|Himbaba-o lvs, boiled (Alokon dahon, nilaga)|0.493|0.016
D094|Horseradish tree lvs, raw (Malunggay dahon/Drumstick tree lvs)|1.076|0.097
D095|Horseradish tree lvs, boiled (Malunggay dahon, nilaga/ Drumstick tree lvs, boiled)|0.629|0.031
D096|Horseradish tree lvs, dwarf, raw (Malunggay dahon, unano)|0.887|0.09
D097|Horseradish tree lvs, dwarf, boiled (Malunggay dahon, unano, nilaga)|0.482|0.03
D098|Horseradish tree lvs, Japanese, raw (Malunggay dahon, Hapon)|0.6|0.062
D099|Horseradish tree lvs, Japanese, boiled (Malunggay dahon, Hapon, nilaga)|0.415|0.024
D100|Horseradish tree pod, raw (Malunggay bunga)|0.932|0.025
D101|Horseradish tree pod, boiled (Malunggay bunga, nilaga)|0.246|0.011
D102|Hyacinth bean pod, raw (Bataw bunga)|0.448|0.025
D103|Hyacinth bean pod, boiled (Bataw bunga, nilaga)|0.337|0.013
D104|Jackfruit fruit, unripe, raw (Langka bunga, hilaw)|0.578|0.02
D105|Jackfruit seed, raw (Langka buto)|1.641|0.055
D106|Jackfruit seed, boiled (Langka buto, nilaga)|1.555|0.045
D107|Jute lvs, raw (Saluyot/Pasaw dahon)|0.707|0.061
D108|Jute lvs, boiled (Saluyot/Pasaw dahon, nilaga)|0.442|0.029
D111|Lagikway lvs, raw (Sunset muskmallow lvs)|0.54|0.04
D112|Lagikway lvs, boiled (Sunset muskmallow lvs, boiled)|0.3|0.013
D113|Chinese leek lvs, raw (Kutsay dahon/Chinese chives lvs)|0.343|0.024
D114|Chinese leek lvs, boiled (Kutsay dahon, nilaga/Chinese chives lvs, boiled)|0.192|0.013
D115|Lettuce lvs & petioles, raw (Letsugas dahon at tangkay)|0.224|0.013
D116|Lettuce tree, young lvs, raw (Koles maluko talbos)|0.434|0.036
D117|Lettuce tree, young lvs, boiled (Koles maluko talbos, nilaga)|0.26|0.007
D118|Lima bean pod, raw (Patani bunga)|1.263|0.083
D119|Lima bean pod, boiled (Patani bunga, nilaga)|0.995|0.07
D120|Limang sugat, young lvs, raw|0.558|0.034
D121|Malabar nightshade lvs, raw (Alugbati dahon/Spinach vine lvs)|0.332|0.024
D122|Malabar nightshade lvs, boiled (Alugbati dahon, nilaga)|0.214|0.006
D123|Malibaddu, raw (Lubeg)|0.498|0.012
D124|Mango, young lvs, raw (Mangga talbos)|0.895|0.03
D125|Mango, young lvs, boiled (Mangga talbos, nilaga)|0.496|0.016
D126|Marrow-stem kale lvs and stems, raw (Kales dahon at tangkay)|0.341|0.031
D127|Mexican lilac flower, raw (Kakawati bulaklak)|0.579|0.028
D128|Mexican lilac flowers, boiled (Kakawati bulaklak, nilaga)|0.306|0.014
D129|Morning glory lvs, raw (Malakamote dahon)|0.568|0.04
D130|Mung bean seed, fresh, raw (Munggo buto, sariwa)|1.19|0.077
D131|Mung bean sprout, raw (Toge)|0.637|0.057
D132|Mung bean sprout, boiled (Toge, nilaga)|0.535|0.048
D133|Mushroom, fresh, raw (Kabuti, sariwa)|0.482|0.038
D134|Mustard lvs, raw (Mustasa dahon)|0.236|0.023
D135|Mustard lvs, boiled (Mustasa dahon, nilaga)|0.214|0.013
D137|New Zealand spinach lvs, raw (Ispinaka dahon)|0.325|0.033
D138|New Zealand spinach lvs, boiled (Ispinaka dahon, nilaga)|0.279|0.014
D139|Okra, raw (Ladyfinger)|0.335|0.018
D140|Okra, boiled (Ladyfinger, boiled)|0.302|0.01
D141|Onion, Bombay bulb, raw (Sibuyas, Bombay ulo)|0.515|0.017
D142|Onion, Bombay bulb, boiled (Sibuyas, Bombay ulo, nilaga)|0.472|0.012
D143|Onion, garden shallot bulb, raw (Sibuyas, Tagalog ulo)|0.677|0.017
D144|Onion, garden shallot bulb, boiled (Sibuyas, Tagalog ulo, nilaga)|0.621|0.011
D145|Onion, garden shallot lvs, raw (Sibuyas, Tagalog, dahon)|0.374|0.017
D146|Onion, garden shallot lvs, boiled (Sibuyas, Tagalog, dahon, nilaga)|0.27|0.013
D147|Onion, spring, raw (Sibuyas, mura)|0.405|0.018
D148|Onion, spring, boiled (Sibuyas, mura, nilaga)|0.364|0.013
D149|Pako fern lvs, raw (Fiddlehead fern lvs/Vegetable fern lvs)|0.312|0.032
D150|Pako fern lvs, boiled (Fiddlehead fern lvs, boiled)|0.332|0.019
D151|Palm-like fig, young lvs, raw (Philippine fig, young lvs/Lubi-lubi talbos)|0.495|0.039
D152|Palm-like fig, young lvs, boiled (Philippine fig, young lvs, boiled/Lubi-lubi talbos, nilaga)|0.194|0.012
D153|Pansit-pansitan, raw (Olasiman-bato)|0.154|0.009
D154|Papaya fruit, unripe, raw|0.269|0.01
D155|Papaya, young lvs, raw|1.056|0.061
D156|Papaya, young lvs, boiled|0.672|0.046
D157|Papaya petioles, raw|0.274|0.006
D158|Papaya petioles, boiled|0.242|0.007
D159|Parsley lvs, raw|0.577|0.04
D160|Pechay lvs, raw (Petsay dahon)|0.224|0.021
D161|Pechay lvs, boiled (Petsay dahon, nilaga)|0.209|0.017
D162|Pechay petioles, raw (Petsay tangkay)|0.135|0.006
D163|Pechay petioles, boiled (Petsay tangkay, nilaga)|0.11|0.004
D164|Pepper, chili fruit, raw (Sili, labuyo, bunga)|0.75|0.048
D165|Pepper, chili lvs, raw (Sili, labuyo, dahon)|0.596|0.058
D166|Pepper, chili lvs, boiled (Sili, labuyo, dahon, nilaga)|0.519|0.018
D167|Pepper, sweet/bell long, green, raw (Sili, sweet/bell, mahaba, berde)|0.441|0.018
D168|Pepper, sweet/bell, long, green, boiled (Sili, sweet/bell, mahaba, berde, nilaga)|0.319|0.009
D169|Pepper, sweet/bell, long, red, raw (Sili, sweet/bell, mahaba, pula)|0.753|0.024
D170|Pepper, sweet/bell, round, green, raw (Sili, sweet/bell, bilog, berde)|0.278|0.009
D171|Pepper, sweet/bell, round, green, boiled (Sili, sweet/bell, bilog, berde, nilaga)|0.166|0.005
D172|Pepper, sweet/bell, round, red, raw (Sili, sweet/bell, bilog, pula)|0.359|0.005
D173|Philippine spinach lvs, raw (Talinum dahon/Ceylon spinach lvs)|0.293|0.027
D174|Philippine spinach lvs, boiled (Talinum dahon, nilaga/Ceylon spinach lvs, boiled)|0.234|0.008
D175|Pigeon pea pod, raw (Kadyos bunga)|1.487|0.082
D176|Pigeon pea pod, boiled (Kadyos bunga, nilaga)|0.839|0.056
D177|Pigeon pea seed, fresh, raw (Kadyos buto, sariwa)|1.431|0.082
D178|Malabar bauhinia lvs, raw (Alibangbang/Alambangbang dahon)|0.6|0.025
D179|Prickly chaff-flower, lvs, raw (Lupo-lupo/Hangod)|0.594|0.064
D180|Purslane lvs, raw (Olasiman dahon)|0.308|0.023
D181|Purslane lvs, boiled (Olasiman dahon, nilaga)|0.263|0.013
D182|Racaba lvs, raw (Bunga-bunga dahon/Dwarf copperleaf lvs)|0.578|0.033
D183|Radish, raw (Labanos/Rabanos, lamang ugat)|0.197|0.006
D184|Radish, boiled (Labanos/Rabanos, lamang ugat, nilaga)|0.145|0.002
D185|Radish, pod, raw (Labanos/Rabanos, bunga)|0.325|0.017
D186|Rhubarb, young petioles, raw (Garden rhubarb)|0.273|0.006
D187|Roselle lvs, raw|0.63|0.028
D188|Sabitan, lvs, raw|0.695|0.062
D189|Seaweed, gut weed, dried (Bitukang manok, tuyo/Hollow green nori, dried)|1.084|0.014
D190|Sea purslane lvs, raw (Dampalit dahon)|0.252|0.018
D191|Sea purslane lvs, boiled (Dampalit dahon, nilaga)|0.358|0.01
D192|Seaweed, balbalulang, raw (Balbalulang/Balbalolang)|0.227|0.004
D193|Seaweed, gamet, dried (Gamet, tuyo)|2.524|0.237
D194|Seaweed, kawkawayan, raw (Kawkawayan/Gulaman dagat/Ceylon moss seaweed)|0.671|0.022
D195|Seaweed, kulot, raw (Kulot)|0.244|0.006
D196|Seaweed, lato, raw (Lato)|0.097|0.001
D198|Seaweed, pokpoklo, raw (Pokpoklo)|0.138|0.012
D199|Sesbania flower, raw (Katuray bulaklak)|0.311|0.01
D200|Sesbania flower, boiled (Katuray bulaklak, nilaga)|0.283|0.01
D201|Sesbania lvs, raw (Katuray dahon)|0.758|0.066
D202|Sesbania lvs, boiled (Katuray dahon, nilaga)|0.508|0.06
D203|Slender/Spineless amaranth lvs, raw (Kulitis dahon)|0.591|0.045
D204|Slender/Spineless amaranth lvs, boiled (Kulitis dahon, nilaga)|0.344|0.033
D205|Snake gourd fruit, raw (Pakupis bunga)|0.184|0.006
D206|Snap bean pod, green, raw (Abitsuwelas/Baguio beans bunga, berde)|0.361|0.02
D207|Snap bean pod, green, boiled (Abitsuwelas/Baguio beans bunga, berde, nilaga)|0.265|0.008
D208|Snap bean pod, white, raw (Abitsuwelas/Baguio beans bunga, puti)|0.306|0.019
D209|Snap bean pod, white, boiled (Abitsuwelas/Baguio beans bunga, puti, nilaga)|0.141|0.01
D210|Snap bean seed, black & brown, fresh, raw (Abitsuwelas/Baguio beans buto, kulay kape, sariwa)|1.846|0.113
D211|Snow/Sugar pea pod, raw (Sitsaro)|0.668|0.03
D212|Snow/Sugar pea pod, boiled (Sitsaro, nilaga)|0.4|0.015
D213|Soybean seed, fresh, raw (Utaw buto, sariwa)|1.509|0.131
D214|Soybean seed, fresh, boiled (Utaw buto, sariwa, nilaga)|1.444|0.124
D215|Spanish plum, young lvs, raw (Siniguelas talbos)|0.66|0.045
D216|Spanish plum, young lvs, boiled (Siniguelas talbos, nilaga)|0.386|0.019
D217|Spiny pigweed/Thorny amaranth lvs, raw (Uray dahon)|0.629|0.055
D218|Spiny pigweed/Thorny amaranth lvs, boiled (Uray dahon, nilaga)|0.367|0.016
D219|Sponge gourd fruit, raw (Patola bunga)|0.209|0.007
D220|Sponge gourd fruit, boiled (Patola bunga, nilaga)|0.16|0.004
D221|Sponge gourd lvs, raw (Patola dahon)|0.37|0.04
D222|Sponge gourd lvs, boiled (Patola dahon, nilaga)|0.137|0.014
D223|Squash flower, raw (Kalabasa bulaklak)|0.329|0.019
D224|Squash flower, boiled (Kalabasa bulaklak, nilaga)|0.189|0.004
D225|Squash fruit, raw (Kalabasa bunga)|0.678|0.012
D226|Squash fruit, boiled (Kalabasa bunga, nilaga)|0.466|0.004
D227|Squash lvs, raw (Kalabasa dahon)|0.382|0.034
D228|Squash lvs, boiled (Kalabasa dahon, nilaga)|0.268|0.016
D229|Squash, summer fruit, raw (Kalabasa bunga, puti)|0.214|0.006
D230|String/Yard long bean lvs, raw (Sitaw talbos)|0.444|0.042
D231|String/Yard long bean lvs, boiled (Sitaw talbos, nilaga)|0.274|0.021
D232|String/Yard long bean pod, green, raw (Sitaw bunga, berde)|0.383|0.027
D233|String/Yard long bean pod, green, boiled (Sitaw bunga, berde, nilaga)|0.521|0.04
D234|String/Yard long bean pod, red, raw (Sitaw bunga, pula)|0.442|0.028
D235|String/Yard long bean pod, red, boiled (Sitaw bunga, pula, nilaga)|0.346|0.015
D236|String/Yard long bean pod, white, raw (Sitaw bunga, puti)|0.467|0.022
D237|String/Yard long bean pod, white, boiled (Sitaw bunga, puti, nilaga)|0.229|0.014
D238|String/Yard long bean seed, green, fresh, raw (Sitaw buto, berde, sariwa)|1.192|0.092
D239|String/Yard long bean seed, green, fresh, boiled (Sitaw buto, berde, sariwa, nilaga)|1.188|0.127
D240|Sugar palm, heart of palm, raw (Kaong ubod)|0.377|0.013
D241|Swamp amaranth lvs, raw (Lupo dahon)|0.522|0.051
D242|Swamp cabbage lvs, raw (Kangkong dahon/Water spinach lvs)|0.388|0.033
D243|Swamp cabbage lvs, boiled (Kangkong dahon, nilaga/Water spinach lvs, boiled)|0.284|0.015
D244|Sweet potato lvs, raw (Kamote dahon)|0.489|0.039
D245|Sweet potato lvs, boiled (Kamote dahon, nilaga)|0.291|0.011
D246|Sweet potato lvs, purple, raw (Kamote dahon, murado)|0.694|0.047
D247|Sweet potato lvs, purple, boiled (Kamote dahon, murado, nilaga)|0.239|0.018
D248|Tamarind flower, raw (Sampalok bulaklak)|0.862|0.025
D249|Tamarind lvs, raw (Sampalok dahon)|0.802|0.039
D250|Tamarind lvs, boiled (Sampalok dahon, nilaga)|0.537|0.024
D251|Ivy gourd lvs, raw (Tamling dahon)|0.487|0.049
D252|Ivy gourd lvs, boiled (Tamling dahon, nilaga)|0.492|0.035
D253|Taro lvs, raw (Gabi dahon)|0.734|0.043
D254|Taro lvs, boiled (Gabi dahon, nilaga)|0.48|0.014
D255|Taro petioles, raw (Gabi tangkay)|0.214|0.003
D256|Taro petioles, boiled (Gabi tangkay, nilaga)|0.145|0.002
D257|Tomato, raw (Kamatis)|0.249|0.008
D258|Tomato, boiled (Kamatis, nilaga)|0.249|0.004
D259|Tomato, Spanish, ripe, raw (Kamatis, Kastila, hinog)|0.644|0.023
D260|Yam bean, raw (Singkamas lamang-ugat/Jicama)|0.454|0.011
D261|Yam bean, pod, raw (Singkamas bunga)|0.515|0.026
D263|Water caltrop, boiled (Sungay kalabaw, nilaga/Bullnut, boiled)|2.257|0.094
D264|Water chestnut, raw (Apulid lamang-ugat)|1.767|0.023
D265|Water chestnut, boiled (Apulid lamang-ugat, nilaga)|2.461|0.027
D268|Watercress, raw (Tonghoy)|0.259|0.01
D269|Wax gourd fruit, raw (Kundol bunga)|0.195|0.004
D270|Wax gourd fruit, boiled (Kundol bunga, nilaga)|0.133|0.001
D271|Wild ginger, raw (Tumbong aso/Bitter ginger)|0.32|0.021
D272|Winged bean pod, raw (Sigarilyas/Kalamismis, bunga)|0.311|0.02
D273|Winged bean pod, boiled (Sigarilyas/Kalamismis bunga, nilaga)|0.347|0.016
D274|Asparagus, canned|0.304|0.016
D275|Bamboo shoot, canned (Labong, de lata)|0.184|0.011
D276|Bamboo shoot, dried (Labong, tuyo)|3.57|0.171
D277|Black wood ear mushroom, dried (Tengang daga, tuyo)|3.245|0.084
D278|Cucumber, salted, canned (Pipino, inasnan, de lata)|0.366|0.029
D279|Mushroom, canned (Kabuti, de lata)|0.228|0.023
D280|Mushroom, dried (Kabuti, tuyo)|3.305|0.16
D281|Mustard lvs, pickled (Mustasa dahon, buro)|0.157|0.014
D282|Mustard lvs, salted (Mustasa dahon, inasnan)|0.282|0.019
D283|Olive, green, in brine, raw (Aseytuna, berde)|1.322|0.013
D284|Olive, ripe, in brine, raw (Aseytuna, hinog)|1.584|0.01
D285|Papaya fruit, unripe, dried (Papaya bunga, hilaw, tuyo)|3.35|0.067
D286|Pickle relish, raw|1.449|0.003
D287|Pickles, mixed, raw|1.627|0.002
D288|Pickles, papaya, raw (Atsara, papaya)|2.027|0.008
D289|Pickles, whole, gherkins, raw|1.317|0.004
D290|Pimiento, canned|0.201|0.006
D292|Radish, salted, canned (Labanos, inasnan, de lata)|0.456|0.027
D293|Taro lvs, dried (Gabi dahon, tuyo)|3.876|0.231
D294|Bagbagkong flower, raw, raw (Sabidukong/Latok)|0.494|0.041
D295|Batwan, immature fruit, raw, raw (Binucao/Binukaw)|0.529|0.006
D296|Bitter melon/gourd, wild, fruit, raw, raw (Ampalayang ligaw)|0.291|0.012
D297|Malunggay leaves powder, dry|3.815|0.288
D298|Mangrove apple, raw, raw (Bakawan bunga)|0.717|0.016
D299|Ivy gourd, immature fruit, raw, raw (Tamling bunga)|0.283|0.012
D300|Basil, sweet, fresh, raw|0.462|0.033
D301|Libas, mature lvs, raw (Common hog plum lvs, mature)|0.897|0.038
D302|Libas, young lvs, raw (Common hog plum lvs, young)|0.835|0.028
D303|Thyme, fresh, raw|1.183|0.053
D304|Ginger, raw (Luya)|0.456|0.011
D305|Turmeric, raw (Luyang dilaw)|0.707|0.02
E001|Apple, green (Mansanas, berde)|0.625|0.005
E002|Apple, red (Mansanas, pula)|0.669|0.007
E003|Atemoya|0.627|0.005
E004|Avocado, green (Abokado, berde)|1.014|0.009
E005|Avocado, red (Abokado, murado)|1|0.009
E006|Banana, bungulan (Saging, bungulan)|1.056|0.01
E007|Banana, butuan (Saging, butuan)|1.007|0.013
E008|Banana, cavendish, ripe (Saging, cavendish, hinog)|1.041|0.009
E009|Banana, cavendish, unripe (Saging, cavendish, hilaw)|1.123|0.011
E010|Banana, gloria (Saging, gloria)|1.321|0.011
E011|Banana, lacatan (Saging, lakatan)|1.258|0.014
E012|Banana, latundan (Saging, latundan)|1.051|0.012
E013|Banana, murado (Saging, murado)|1.073|0.012
E014|Banana, saba (Saging, saba)|1.1|0.011
E015|Banana, saba, boiled (Saging, saba, nilaga)|1.592|0.012
E016|Banana, ternate (Saging, ternate)|1.336|0.009
E017|Banana, tuldok (Saging, tuldok/tindok/tandok)|0.994|0.011
E018|Bignay (Bugnay/Salamander tree fruit)|0.352|0.007
E019|Bilimbi (Kamyas/Kamias/Kalamyas)|0.226|0.007
E020|Black/Java plum (Duhat/Jambolan)|0.708|0.008
E021|Barbados gooseberry|0.355|0.01
E022|Buri palm (Buli)|0.749|0.007
E023|Calamansi/Philippine lemon (Kalamansi/Calamondin)|0.438|0.004
E024|Canistel (Tiesa/Eggfruit)|1.718|0.025
E025|Cashew fruit (Kasuy bunga)|0.634|0.007
E026|Java apple (Makopa/Wax jambu/Wax apple)|0.337|0.004
E027|Custard apple (Anonas/Bullock's heart)|1.314|0.014
E028|Durian|1.632|0.02
E029|Velvet apple (Mabolo)|0.883|0.006
E030|Grape (Ubas)|0.831|0.004
E031|Guava, red (Bayabas, pula)|1.024|0.009
E032|Guava, white (Bayabas, puti)|0.699|0.008
E033|Jackfruit (Langka/Nangka)|1.108|0.014
E034|Johey oak (Marang)|1.276|0.01
E035|Jamaica cherry (Datiles/Aratiles)|0.998|0.02
E036|Jujube Indian/Chinese date (Mansanitas)|0.732|0.01
E037|Kaffir lime (Kabuyaw)|0.421|0.006
E038|Kalumpit (Batangas cherry)|0.768|0.013
E039|Lanzon (Lansones/Langsat)|0.635|0.01
E040|Lemon (Limon)|0.416|0.005
E041|Lemon peel (Limon, balat)|0.815|0.011
E042|Lime (Dayap/Key lime)|0.5|0.008
E043|Lime peel (Dayap, balat)|1.214|0.034
E044|Lipoti (Lipote/Igot)|0.769|0.007
E045|Lychee/Litchi (Lechiyas/Litsiyas)|0.873|0.015
E046|Madras thorn (Camachile/Kamatsile/Manila tamarind)|0.928|0.032
E047|Malay apple (Yambo)|0.438|0.005
E048|Malay gooseberry (Iba/Karmay/Bangkiling/Tahitian gooseberry)|0.403|0.008
E049|Mango, Indian, unripe (Mangga, Indiyan, hilaw)|0.53|0.003
E050|Mango, Manila super, medium ripe (Mangga, kalabaw, manibalang)|0.66|0.004
E051|Mango, Manila super, ripe (Mangga, kalabaw, hinog)|0.698|0.006
E052|Mango, Manila super, unripe (Mangga, kalabaw, hilaw)|0.634|0.005
E053|Mango, paho, unripe (Mangga, paho/pahutan, hilaw)|0.738|0.007
E054|Mango, piko, medium ripe (Mangga, piko, manibalang)|0.829|0.003
E055|Mango, piko, ripe (Mangga, piko, hinog)|0.802|0.007
E056|Mango, piko, unripe (Mangga, piko, hilaw)|0.688|0.005
E057|Mango, supsupin, ripe (Mangga, supsupin, hinog)|0.913|0.012
E058|Mangosteen|0.844|0.007
E059|Many-spiked flacourtia (Seryale/Bitangol/Governor's Plum)|1.182|0.006
E060|Marmalade plum (Chico-mamey)|1.131|0.012
E061|Melon (Milon)|0.239|0.005
E062|Melon, honey dew|0.419|0.003
E064|Melon, watermelon (Pakwan)|0.31|0.001
E065|Orange, Ladu (Dalandan, Ladu)|0.346|0.004
E066|Orange, Szinkom (Dalandan, Szinkom)|0.306|0.003
E068|Papaya fruit, medium ripe|0.526|0.007
E069|Papaya fruit, ripe|0.531|0.005
E070|Pear (Peras)|0.574|0.004
E071|Persimmon, kaki (Asian persimmon)|0.858|0.004
E072|Philippine dillenia (Katmon)|0.326|0.003
E073|Pineapple (Pinya)|0.554|0.004
E074|Pomegranate (Granada)|0.644|0.007
E075|Pomelo (Suha/Lukban)|0.506|0.007
E076|Rambutan|0.873|0.012
E077|Rattan fruit (Alimuran)|0.876|0.006
E078|Santol (Cotton fruit)|0.67|0.007
E079|Sapodilla (Chico)|1.081|0.005
E080|Sapote (Ebony persimmon)|0.925|0.008
E081|Stinking passion flower fruit (Pasionaryang mabaho)|0.617|0.006
E082|Stinking passion flower juice (Pasionaryang mabaho, katas)|0.558|0.008
E083|Soursop (Guyabano)|0.701|0.011
E084|Spanish plum (Siniguwelas)|0.878|0.009
E085|Star apple, green (Kaymito, berde)|0.739|0.007
E086|Star apple, purple (Kaymito, murado)|0.802|0.013
E087|Starfruit (Balimbing)|0.391|0.005
E088|Strawberry|0.338|0.008
E089|Sugar apple/Sweetsop (Atis)|1.036|0.013
E090|Sugar palm (Kaong)|0.194|0.001
E091|Sugar palm, boiled (Kaong, nilaga)|0.134|0.001
E092|Susong-kalabaw (Carabao's teats)|0.388|0.007
E093|Tamarind, ripe (Sampalok, hinog)|2.578|0.02
E094|Tamarind, unripe (Sampalok, hilaw)|0.771|0.009
E095|Tamarind, unripe, boiled (Sampalok, hilaw, nilaga)|0.301|0.007
E096|Banana chips, salted|5.852|0.018
E097|Banana chips, sweetened|5.683|0.015
E098|Banana cracker, sweetened|5.089|0.021
E099|Banana fritter (Maruya, saging)|2.395|0.03
E100|Banana, saba, mashed, with sugar & marg (Linupak, saging saba)|2.036|0.014
E101|Banana, saba, with sugar, fried (Banana cue)|1.826|0.02
E102|Banana, saba, with sugar, wrapped, fried (Turon, saging saba)|2.592|0.024
E103|Bilimbi, pickled (Kamias, buro)|0.217|0.005
E104|Cherry, in syrup, drnd|1.057|0.002
E105|Date, dried|3.464|0.017
E106|Dikyam|2.464|0.019
E107|Fruit cocktail, tropical, in syrup, canned|1.026|0.002
E108|Jujube Indian/Chinese date, dried (Mansanitas, tuyo)|3.325|0.011
E109|Mango chips, dried|3.646|0.016
E110|Peach, in heavy syrup, canned (Milokoton, hiniwa, may arnibal, nakalata)|0.729|0.004
E113|Pineapple, crushed, canned|0.874|0.005
E114|Pineapple, slice, canned|1.188|0.004
E115|Prune|2.783|0.025
E116|Raisin (Pasas)|3.395|0.035
E117|Dragon fruit (Pitaya)|0.658|0.01
E118|Kandis, flesh|0.653|0.003
E119|Kandis, pulp|0.602|0.003
E120|Libas fruit, ripe (Common hog plum fruit, ripe)|0.509|0.008
E121|Libas fruit, unripe (Common hog plum fruit, unripe)|0.397|0.008
E122|Maraitum|0.918|0.005
E123|Palau-biyok|1.151|0.006
E124|Sapinit (Wild raspberry)|0.755|0.012
E125|Tabo|1.102|0.004
F001|Beef blood, raw (Baka dugo)|0.898|0.206
F002|Beef blood, barbecued (Baka dugo, barbecued/"rambo")|0.931|0.197
F003|Beef brain, raw (Baka utak)|1.27|0.103
F004|Beef brain, boiled (Baka utak, nilaga)|1.553|0.122
F005|Beef brisket, raw (Baka punta y pecho)|2.114|0.182
F006|Beef chuck, raw (Baka paypay)|1.705|0.19
F007|Beef chuck, lean, boiled (Baka paypay, laman, nilaga)|1.088|0.114
F008|Beef club steak, raw (Baka tagiliran, unahan)|1.041|0.231
F009|Beef flank, raw (Baka camto)|2.306|0.194
F010|Beef head, raw (Baka ulo)|1.394|0.25
F011|Beef heart, raw (Baka puso)|1.386|0.188
F012|Beef intestine, large, raw (Baka bitukang malaki)|1.033|0.05
F013|Beef intestine, small, raw (Baka bitukang maliit)|1.09|0.164
F014|Beef kidney, raw (Baka bato)|0.89|0.162
F015|Beef lean meat, raw (Baka laman)|1.338|0.231
F016|Beef lean meat, boiled (Baka laman, nilaga)|1.462|0.253
F017|Beef lean meat, broiled (Baka laman, inihaw)|1.486|0.304
F018|Beef lean meat, fried (Baka laman, prito)|1.829|0.302
F019|Beef liver, raw (Baka atay)|1.444|0.206
F020|Beef liver, boiled (Baka atay, nilaga)|1.54|0.255
F021|Beef lung, raw (Baka baga)|0.978|0.172
F022|Beef mammary, raw (Baka sinuso)|5.498|0.066
F023|Beef omasum, raw (Baka librilyo)|0.946|0.151
F024|Beef omasum, boiled (Baka librilyo, nilaga)|0.925|0.148
F025|Beef plate, raw (Baka tadyang)|2.033|0.182
F026|Beef porterhouse steak, raw (Baka tagiliran, gitna)|1.053|0.234
F027|Beef reticulum, raw (Baka mansanilya)|1.701|0.139
F028|Beef reticulum, boiled (Baka mansanilya, nilaga)|1.666|0.115
F029|Beef rib roast, raw (Baka kadera)|3.142|0.151
F030|Beef round, raw (Baka pierna corta at pierna larga)|1.386|0.207
F031|Beef round, boiled (Baka pierna corta at pierna larga, nilaga)|1.056|0.192
F032|Beef round, broiled (Baka pierna corta at pierna larga, inihaw)|1.315|0.214
F033|Beef round, fried (Baka pierna corta at pierna larga, prito)|1.402|0.211
F034|Beef rump, raw (Baka tapadera)|1.044|0.207
F035|Beef shank, raw (Baka kenchi)|1.148|0.215
F036|Beef shank, boiled (Baka kenchi, nilaga)|0.915|0.195
F037|Beef short rib, raw (Baka tadyang)|2.482|0.202
F038|Beef sirloin, raw (Baka tagiliran, hulihan)|1.324|0.205
F039|Beef sirloin, boiled (Baka tagiliran, hulihan, nilaga)|1.056|0.183
F040|Beef sirloin, broiled (Baka tagiliran, hulihan, inihaw)|1.383|0.222
F041|Beef sirloin, fried (Baka tagiliran, hulihan, prito)|1.516|0.235
F042|Beef spleen, raw (Baka lapay)|0.948|0.182
F043|Beef spleen, boiled (Baka lapay, nilaga)|0.854|0.164
F044|Beef stomach, raw (Baka sikmura)|1.189|0.176
F045|Beef tail, raw (Baka buntot)|3.602|0.158
F046|Beef tenderloin, raw (Baka solomilyo)|1.281|0.228
F047|Beef tongue, raw (Baka dila)|2.136|0.148
F048|Beef tongue, boiled (Baka dila, nilaga)|2.268|0.114
F049|Beef tripe, raw (Baka goto)|1.018|0.11
F050|Beef tripe, boiled (Baka goto, nilaga)|0.94|0.103
F051|Beef uterus, raw (Baka bahay guya)|0.88|0.158
F052|Carabeef blood, raw (Kalabaw dugo)|0.752|0.186
F053|Carabeef brain, raw (Kalabaw utak)|1.361|0.094
F054|Carabeef chuck, raw (Kalabaw paypay)|0.996|0.186
F055|Carabeef heart, raw (Kalabaw puso)|1.138|0.174
F056|Carabeef intestine, large, raw (Kalabaw bitukang malaki)|1.651|0.093
F057|Carabeef intestine, small, raw (Kalabaw bitukang maliit)|1.477|0.104
F058|Carabeef kidney, raw (Kalabaw bato)|0.766|0.14
F059|Carabeef lean meat, raw (Kalabaw laman)|0.896|0.206
F060|Carabeef lean meat, boiled (Kalabaw laman, nilaga)|1.004|0.224
F061|Carabeef liver, raw (Kalabaw atay)|1.077|0.155
F062|Carabeef lung, raw (Kalabaw baga)|0.87|0.186
F063|Carabeef omasum, raw (Kalabaw librilyo)|0.37|0.087
F064|Carabeef reticulum, raw (Kalabaw mansanilya)|1.185|0.112
F065|Carabeef round, raw (Kalabaw hita)|0.942|0.204
F066|Carabeef round steak, raw (Kalabaw pierna corta at pierna larga)|1|0.214
F067|Carabeef rump, raw (Kalabaw tapadera)|0.853|0.193
F068|Carabeef shank, raw (Kalabaw kenchi)|1.024|0.202
F069|Carabeef spleen, raw (Kalabaw lapay)|0.983|0.212
F070|Carabeef stomach, raw (Kalabaw sikmura)|0.811|0.187
F071|Carabeef with fat, raw (Kalabaw laman, may taba)|1.196|0.218
F072|Carabeef with fat, boiled (Kalabaw laman, may taba, nilaga)|1.472|0.269
F075|Chevon back, raw (Kambing likod)|0.96|0.204
F076|Chevon breast, raw (Kambing dibdib)|0.816|0.177
F077|Chevon flank, raw (Kambing tiyan)|1.492|0.166
F078|Chevon heart, raw (Kambing puso)|1.247|0.171
F079|Chevon intestine, small, raw (Kambing bitukang maliit)|0.714|0.102
F080|Chevon kidney, raw (Kambing bato)|0.967|0.159
F081|Chevon leg, raw (Kambing hita at binti)|0.716|0.17
F082|Chevon liver, raw (Kambing atay)|1.294|0.221
F083|Chevon loin, raw (Kambing lomo)|0.946|0.223
F084|Chevon lung, raw (Kambing baga)|0.933|0.17
F085|Chevon neck, raw (Kambing leeg)|1.211|0.233
F086|Chevon rib, raw (Kambing tadyang)|0.904|0.199
F087|Chevon shank, raw (Kambing biyas)|0.891|0.198
F088|Chevon shoulder, raw (Kambing balikat)|0.903|0.174
F089|Chevon stomach, raw (Kambing sikmura)|0.567|0.098
F090|Chick, one-day old, fried|2.374|0.253
F091|Chicken back, raw (Manok likod)|2.073|0.174
F092|Chicken blood, raw (Manok dugo)|0.585|0.139
F093|Chicken breast, raw (Manok pitso)|1.314|0.216
F094|Chicken feet, raw (Manok paa)|1.87|0.247
F095|Chicken feet, barbecued (Manok paa, barbecued/"adidas")|2.291|0.269
F096|Chicken gizzard, raw (Manok balun-balunan)|1.062|0.218
F097|Chicken head, raw (Manok ulo)|1.294|0.131
F098|Chicken head, barbecued (Manok ulo, barbecued/"helmet")|2.195|0.205
F099|Chicken heart, raw (Manok puso)|1.971|0.116
F100|Chicken intestine, raw (Manok bituka)|1.546|0.13
F101|Chicken intestine, barbecued (Manok bituka, barbecued/"IUD"/Isaw manok)|2.112|0.282
F102|Chicken leg/drumstick, raw (Manok binti)|2.043|0.171
F103|Chicken liver, raw (Manok atay)|1.235|0.181
F104|Chicken neck, raw (Manok leeg)|3.138|0.141
F105|Chicken pullet, breast, raw (Manok dumalaga, pitso)|1.027|0.196
F106|Chicken pullet, thigh, raw (Manok dumalaga, hita)|1.027|0.196
F107|Chicken thigh, raw (Manok hita)|1.485|0.198
F108|Chicken thigh & leg, raw (Manok hita at binti)|1.874|0.176
F109|Chicken wing, raw (Manok pakpak)|1.944|0.189
F110|Chicken white meat, raw (Manok laman)|1.103|0.206
F111|Chicken, white meat, boiled (Manok laman, nilaga)|1.73|0.329
F112|Chicken, white meat, fried (Manok laman, prito)|2.26|0.403
F113|Chicken, whole, raw (Manok buo)|2.154|0.174
F116|Duck back, raw (Pato likod)|1.912|0.226
F117|Duck blood, raw (Pato dugo)|0.617|0.107
F118|Duck breast, raw (Pato pitso)|1.569|0.228
F119|Duck gizzard, raw (Pato balun-balunan)|1.082|0.221
F120|Duck liver, raw (Pato atay)|1.162|0.156
F121|Duck thigh, raw (Pato hita)|1.711|0.205
F122|Duck wing, raw (Pato pakpak)|1.444|0.244
F123|Duck, wild, breast, raw (Baliwis pitso)|0.85|0.199
F124|Duck, wild, thigh, raw (Baliwis hita)|0.852|0.195
F125|Frog meat, raw (Palaka laman)|0.89|0.209
F126|Goose breast, raw (Gansa dibdib)|1.224|0.234
F127|Goose thigh, raw (Gansa hita)|1.271|0.23
F128|Lamb flank, raw (Tupa tiyan)|1.492|0.166
F129|Lamb foreshank, raw (Tupa biyas, harapan)|1.345|0.199
F130|Lamb hind shank, raw (Tupa biyas, likod)|1.238|0.206
F131|Lamb liver, raw (Tupa atay)|1.356|0.218
F132|Lamb loin, raw (Tupa lomo)|1.231|0.202
F133|Lamb lung, raw (Tupa baga)|0.945|0.173
F134|Lamb neck, raw (Tupa leeg)|1.413|0.189
F135|Lamb riblet, raw (Tupa tadyang)|1.567|0.169
F136|Lamb roast/back, raw (Tupa likod)|1.29|0.192
F137|Lamb shoulder, raw (Tupa balikat)|1.337|0.161
F139|Moor hen breast, raw (Ulok pitso)|1.468|0.214
F140|Moor hen gizzard, raw (Ulok balun-balunan)|1.132|0.225
F141|Moor hen liver, raw (Ulok atay)|1.295|0.18
F142|Moor hen thigh, raw (Ulok hita)|1.335|0.201
F143|Pigeon breast, raw (Kalapati pitso)|2.07|0.171
F144|Pigeon thigh, raw (Kalapati hita)|2.393|0.146
F145|Pigeon, squab/young meat, raw (Kalapati pitson)|1.535|0.17
F146|Pork back fat, raw (Baboy taba sa likod)|5.126|0.116
F147|Pork belly, raw (Baboy liempo)|3.928|0.145
F148|Pork belly, broiled (Baboy liempo, inihaw)|2.126|0.14
F149|Pork belly, fried (Baboy liempo, prito)|2.454|0.123
F151|Pork belly, boiled (Baboy liempo, nilaga)|4.444|0.13
F152|Pork blood, raw (Baboy dugo)|0.548|0.116
F153|Pork Boston butt, raw (Baboy paypay)|3.29|0.143
F154|Pork Boston butt, boiled (Baboy paypay, nilaga)|3.455|0.101
F155|Pork Boston butt, broiled (Baboy paypay, inihaw)|2.032|0.139
F156|Pork Boston butt, fried (Baboy paypay, prito)|2.386|0.142
F157|Pork Boston butt, lean, raw (Baboy paypay, laman)|2.78|0.173
F158|Pork Boston butt, lean, boiled (Baboy paypay, laman, nilaga)|2.118|0.156
F159|Pork Boston butt, lean, broiled (Baboy paypay, laman, inihaw)|1.54|0.223
F160|Pork Boston butt, lean, fried (Baboy paypay, laman, prito)|1.36|0.205
F161|Pork center loin, raw (Baboy tagiliran, laman)|5.189|0.125
F162|Pork chop, raw (Baboy kostillas)|3.901|0.145
F163|Pork ear, raw (Baboy tenga)|3.845|0.118
F164|Pork ear, barbecued (Baboy tenga, barbecued)|3.499|0.238
F165|Pork ham, raw (Baboy pigi/pigue)|2.978|0.163
F166|Pork head, raw (Baboy ulo)|3.26|0.144
F167|Pork heart, raw (Baboy puso)|1.157|0.164
F168|Pork intestine, large, raw (Baboy bitukang malaki)|0.806|0.096
F169|Pork intestine, small, raw (Baboy bitukang maliit)|0.711|0.126
F170|Pork intestine, small, barbecued (Baboy bitukang maliit, barbecued/Isaw baboy)|3.176|0.206
F171|Pork kidney, raw (Baboy bato)|1.051|0.144
F172|Pork kidney, boiled (Baboy bato, nilaga)|1.056|0.139
F173|Pork leg, raw (Baboy pata)|2.032|0.202
F174|Pork liver, raw (Baboy atay)|1.192|0.18
F175|Pork liver, boiled (Baboy atay, nilaga)|1.703|0.178
F176|Pork liver, broiled (Baboy atay, inihaw)|1.804|0.198
F177|Pork liver, fried (Baboy atay, prito)|1.966|0.199
F178|Pork lung, raw (Baboy baga)|0.73|0.122
F179|Pork picnic, raw (Baboy kasim)|3.866|0.134
F180|Pork picnic, boiled (Baboy kasim, nilaga)|3.679|0.148
F181|Pork skin, raw (Baboy balat)|3.186|0.198
F182|Pork spare rib, raw (Baboy tadyang)|2.933|0.146
F183|Pork spleen, raw (Baboy lapay)|0.869|0.161
F184|Pork spleen, boiled (Baboy lapay, nilaga)|0.941|0.152
F185|Pork stomach, raw (Baboy sikmura)|1.213|0.131
F186|Pork tail, raw (Baboy buntot)|4.765|0.154
F187|Pork tenderloin, raw (Baboy lomo)|2.369|0.167
F188|Pork tongue, raw (Baboy dila)|2.414|0.148
F189|Pork uterus, raw (Baboy bahay-guya)|0.769|0.154
F190|Pork, suckling, belly, raw (Baboy litsunin, liempo)|1.74|0.183
F191|Pork, suckling, blood, raw (Baboy litsunin, dugo)|0.564|0.115
F192|Pork, suckling, brain, raw (Baboy litsunin, utak)|1.289|0.102
F193|Pork, suckling, heart, raw (Baboy litsunin, puso)|1.246|0.163
F194|Pork, suckling, intestine, large, raw (Baboy litsunin, bitukang malaki)|0.865|0.091
F195|Pork, suckling, intestine, small, raw (Baboy litsunin, bitukang maliit)|0.605|0.125
F196|Pork, suckling, kidney, raw (Baboy litsunin, bato)|0.954|0.159
F197|Pork, suckling, leg, raw (Baboy litsunin, pata)|1.282|0.199
F198|Pork, suckling, liver, raw (Baboy litsunin, atay)|1.156|0.16
F199|Pork, suckling, lung, raw (Baboy litsunin, baga)|0.872|0.158
F200|Pork, suckling, spare rib, raw (Baboy litsunin, tadyang)|1.679|0.17
F201|Pork, suckling, spleen, raw (Baboy litsunin, lapay)|1.054|0.156
F202|Pork, suckling, stomach, raw (Baboy litsunin, sikmura)|0.95|0.143
F203|Quail meat, raw (Pugo laman)|1.537|0.211
F204|Rabbit liver, raw (Kuneho atay)|1.105|0.154
F205|Rabbit thigh, raw (Kuneho hita)|0.942|0.186
F206|Rabbit white meat, raw (Kuneho laman)|0.944|0.182
F207|Snipe lean meat, raw (Agatsona laman)|1.128|0.21
F208|Turkey breast, raw (Pabo pitso)|1|0.241
F209|Turkey liver, raw (Pabo atay)|1.235|0.192
F210|Turkey thigh, raw (Pabo hita)|1.001|0.203
F211|Venison rib, raw (Usa tadyang)|0.885|0.219
F212|Venison thigh, raw (Usa hita)|0.894|0.219
F213|Bacon|6.027|0.111
F214|Beef chunk, canned|2.515|0.147
F215|Beef jerky (Tapa, baka)|1.024|0.138
F217|Beef spread|2.273|0.146
F218|Beef, sweet cured (Tocino, baka)|0.796|0.181
F219|Carabeef jerky (Tapa, kalabaw)|2.203|0.517
F220|Chicken liver spread|2.114|0.084
F221|Chicken meat ball|1.468|0.098
F222|Chicken nugget|2.2|0.155
F223|Sausage, chicken (Longanisa, manok)|1.852|0.107
F224|Chicken spread|2.105|0.104
F225|Corned beef loaf|2.267|0.133
F226|Corned beef, canned (Karne norte)|1.679|0.179
F227|Embotido|1.637|0.101
F228|Ham (Hamon)|4.211|0.164
F229|Ham, chopped, canned|2.197|0.141
F230|Ham, deviled spread|2.541|0.138
F231|Ham, pork, sweet, chopped|1.172|0.107
F232|Hamburger patty|3.193|0.108
F233|Liver pate, canned|2.315|0.145
F234|Liver spread|1.85|0.093
F235|Luncheon meat, canned|3.072|0.137
F236|Luncheon meat, deviled spread|3.08|0.121
F237|Luncheon meat, pork & ham|3.21|0.136
F238|Luncheon meat, pork, Chinese style|2.962|0.107
F240|Meat loaf|1.605|0.097
F241|Pork crackling, internal organ (Chicharon/Sitsaron baboy, lamang loob)|3.726|0.378
F243|Pork jerky (Tapa, baboy)|2.768|0.158
F245|Pork, sweet cured (Tocino, baboy)|2.06|0.112
F246|Pork, sweet cured, Pampanga (Tocino, baboy, Pampanga)|2.234|0.101
F247|Potted meat spread, with cereal, canned|1.863|0.077
F248|Sausage, bologna|1.653|0.101
F249|Sausage, chorizo (Longanisa, chorizo)|4.404|0.296
F250|Sausage, chorizo, Bilbao style (Longanisa, chorizo de Bilbao)|4.355|0.18
F251|Sausage, frankfurter|2.083|0.133
F252|Sausage, ham|1.603|0.141
F253|Sausage, hotdog|2.258|0.134
F254|Sausage, hotdog, smoked|1.596|0.129
F255|Sausage, hotdog, with cheese (Cheese dog)|2.449|0.117
F256|Sausage, mortadella|2.601|0.086
F257|Sausage, pork (Longanisa, baboy)|3.147|0.118
F258|Sausage, pork & beef (Longanisa, baboy at baka)|4.317|0.135
F259|Sausage, pork, Chinese (Longanisa, baboy, Chinese/Chorizo de Macau)|4.978|0.156
F260|Sausage, salami|2.439|0.162
F261|Sausage, Vienna|1.633|0.088
F262|Sausage, Vienna, tidbits|1.266|0.083
F263|Venison jerky (Tapa, usa)|3.232|0.628
F264|Chicken blood, barbecued (Betamax)|0.905|0.16
F265|Chicken, whole, seasoned, roasted (Lechon manok)|2.26|0.248
F266|Chicken, whole, seasoned, roasted, skin and visible fat removed (Lechon manok, walang balat)|1.622|0.262
F267|Pork, barbecued (Barbekyung baboy)|4.082|0.215
F268|Pork back, seasoned, roasted, skin and visible fat removed (Baboy likod, laman, litson)|1.769|0.312
F269|Pork belly, seasoned, roasted (Baboy liempo, litson)|3.848|0.21
F270|Pork belly, seasoned, roasted, skin and visible fat removed (Baboy liempo, litson, walang balat at taba)|2.994|0.24
F271|Pork skin, seasoned, roasted (Baboy balat, litson)|5.586|0.33
F272|Beef franks, raw|2.045|0.139
F273|Sausage, pepperoni, raw|2.37|0.128
G001|Abalone, raw (Lapas/Kapinan)|1.197|0.205
G002|Abalone juice (Lapas/Kapinan katas)|0.744|0.106
G003|Amber fish, raw (Tonto)|0.805|0.181
G004|Sinarapan, raw (Tabios)|0.64|0.133
G005|Anchovy, Indian (adult), raw (Tuakang)|0.849|0.209
G006|Anchovy, long-jawed, without head, raw (Dilis, walang ulo)|1.291|0.199
G007|Anchovy, long-jawed, whole, raw (Dilis, buo)|0.69|0.141
G008|Barracuda, striped, raw (Turcillo)|0.896|0.197
G009|Butterfly fish, threadfin, raw (Paru-paro)|0.846|0.198
G010|Fusilier, goldband, raw (Dalagang bukid)|1.283|0.215
G011|Cardinal fish, raw (Dangat)|0.732|0.174
G012|Carp, raw (Karpa)|1.846|0.178
G013|Catfish, freshwater, raw (Hito)|0.802|0.187
G014|Catfish, saltwater, raw (Kanduli)|0.863|0.182
G015|Cavalla, banded, raw (Talakitok/Maliputo)|1.083|0.201
G016|Cavalla, banded, fried (Talakitok, prito)|1.6|0.202
G017|Cavalla, banded, steamed (Talakitok, pinasingawan)|0.673|0.112
G018|Clam, bilakong, raw (Bilakong)|0.82|0.102
G019|Clam, freshwater, tulya, raw (Tulya)|0.947|0.076
G020|Clam, freshwater, tulya, boiled (Tulya, nilaga)|1.047|0.089
G021|Clam, halaan, raw (Halaan)|0.471|0.067
G022|Clam, halaan, boiled (Halaan, nilaga)|0.735|0.105
G023|Clam, imbao, raw (Imbao)|0.636|0.068
G024|Clam, imbao, boiled (Imbao, nilaga)|0.474|0.064
G025|Clam, kabibi, raw (Kabibi)|0.624|0.09
G026|Clam, kanturi, raw (Kanturi)|0.59|0.122
G027|Clam, lukan, raw (Lukan)|0.427|0.051
G028|Clam, rayed shell, raw (Paros)|0.476|0.087
G029|Clam, razor shell, raw (Tikhan)|0.412|0.08
G030|Clam, tongue, raw (Balay)|0.978|0.124
G031|Clam, tongue, head, blanched (Balay, ulo, binanlian)|0.792|0.059
G032|Clam, tongue, tail, raw (Balay, buntot)|0.512|0.094
G033|Clam, venus, raw (Bigatan)|1.384|0.128
G034|Clam, wedge shell/bean, raw (Alamis)|0.709|0.088
G035|Climbing perch, common, raw (Martiniko)|0.714|0.174
G036|Crab, blue swimming, fat, raw (Alimasag alige)|0.856|0.115
G037|Crab, blue swimming, without fat, raw (Alimasag laman)|0.929|0.199
G038|Crab, blue swimming, without fat, boiled (Alimasag laman, nilaga)|0.981|0.194
G039|Crab, mud/mangrove, fat, raw (Alimango alige)|1.884|0.26
G040|Crab, mud/mangrove, without fat, raw (Alimango laman)|1.028|0.185
G041|Crab, mud/mangrove, without fat, boiled (Alimango laman, nilaga)|0.875|0.176
G042|Crab, shore, raw (Talangka)|1.218|0.138
G043|Crevalle, deep-bellied, raw (Salay-salay aso)|0.866|0.194
G044|Crevalle, even-bellied, raw (Salay-salay)|0.852|0.177
G045|Croaker, tigertooth, raw (Abo)|0.89|0.191
G046|Croaker, plain, raw (Alakaak/Croaker, truncate-tail)|0.8|0.191
G047|Croaker, smooth-scaled whiskered, raw|0.843|0.186
G048|Drepane, speckled, raw (Mayang)|0.798|0.168
G049|Eel, silver pike, raw (Pindanga)|0.718|0.175
G050|Eel, swamp, raw (Palos)|1.389|0.192
G051|Fish roe, raw (Isda, itlog)|1.232|0.173
G052|Flatfish/Brill, rough-scaled, raw (Dapa)|0.838|0.205
G053|Flatfish/Brill, smooth-scaled, raw (Dapang bilog)|0.806|0.197
G054|Flatfish/Turbot, Indian, raw (Kalangkaw)|0.938|0.23
G055|Flathead, Indian, raw (Sunog)|0.902|0.221
G056|Flying fish, raw (Bulador/Borador)|0.858|0.21
G057|Garfish, common, raw (Kambabalo/Hound needlefish)|1.145|0.266
G058|Gizzard shad, short-finned, raw (Kabasi/Chacunda gizzard shad)|0.78|0.186
G059|Goatfish, ochrebanded, raw (Saramulyete)|0.865|0.187
G060|Goby, flat-headed, raw (Biyang puti/Tank goby)|0.806|0.197
G061|Goby, long-tailed, raw (Talimusak)|0.888|0.168
G062|Gouramy, raw (Gurami/Goramy)|0.91|0.169
G063|Grouper, whitespotted, raw (Lapu-lapu)|0.632|0.149
G064|Hair tail, largehead, raw (Balila)|0.8|0.191
G065|Halfbeak, long billed, raw (Buguing)|0.876|0.192
G066|Hard-tail, raw (Oriles)|0.964|0.214
G067|Herring, big-eyed, raw (Tuabak/Dilat)|0.96|0.222
G068|Herring, deep-bodied, raw (Lapad/White sardinella)|0.905|0.197
G069|Lizard fish, common, raw (Kalaso)|0.746|0.182
G070|Mackerel, short-bodied, raw (Hasa-hasa)|1.08|0.216
G071|Mackerel, short-bodied, fried (Hasa-hasa, prito)|2.205|0.216
G072|Mackerel, Spanish, raw (Tangigi)|0.803|0.176
G073|Mackerel, Indian, raw (Alumahan)|1.178|0.218
G074|Milkfish (Bangus)|1.368|0.198
G075|Milkfish, broiled (Bangus, inihaw)|1.368|0.234
G076|Milkfish, fried (Bangus, prito)|1.88|0.236
G077|Mojarra, longfin, raw (Hubad)|0.774|0.189
G078|Mojarra, whipfin, raw (Malakapas)|0.87|0.204
G079|Moonfish, spotted, raw (Chabita/Hiwas)|1.156|0.244
G080|Moray, raw (Malabanos)|1.164|0.201
G081|Mudfish/Murrel, striated, raw (Dalag)|0.992|0.212
G082|Mudfish/Murrel, striated, boiled (Dalag, nilaga)|0.948|0.228
G083|Mullet, black-finned, raw (Talilong/Otomebora mullet)|1.132|0.193
G084|Mullet, large-scaled, raw (Banak)|0.89|0.2
G085|Mussel, green, raw (Tahong)|1.663|0.136
G086|Mussel, green, boiled (Tahong, nilaga)|0.332|0.031
G087|Bream, doublewhip threadfin, raw (Bisugo)|0.895|0.19
G088|Octopus, raw (Pugita)|0.586|0.133
G089|Oyster, raw (Talaba)|0.597|0.059
G090|Oyster, window pane, meat, raw (Kapis, laman)|1.19|0.233
G091|Parrot fish, daisy, raw (Isdang loro)|0.836|0.2
G092|Threadfish, Indian, raw (Damis/Diamond trevally)|0.892|0.205
G093|Silvergrunt, bluecheek, raw (Bangok-ngok)|0.831|0.192
G094|Pomfret, black, raw (Pampano)|0.932|0.188
G095|Bream, humpnose big-eye, raw (Malaking mata)|0.801|0.189
G096|Emperor, pink ear, raw (Bitilla)|0.889|0.211
G097|Seabream, goldsilk, raw (Bakokong moro)|0.769|0.19
G098|Red snapper/Malabar, raw (Maya-maya)|0.642|0.156
G099|Runner, rainbow, raw (Salmon)|0.847|0.196
G100|Sardine, bombon, raw (Tawilis/Freshwater sardinella)|1.141|0.193
G101|Sardine, fimbriated, raw (Tabagak)|1.063|0.205
G102|Sardine, fimbriated, fry, raw (Silinyasi)|1.013|0.206
G103|Sardine, Indian, raw (Tamban/Sardine, Indian oil)|1.203|0.195
G104|Scad, big-eye, raw (Matang baka)|1.048|0.208
G105|Scad, round, raw (Galunggong)|1.005|0.204
G106|Sea bass, raw (Apahap)|0.748|0.178
G107|Sea catfish, smooth-headed, raw (Bunguan/Bongoan)|0.888|0.213
G108|Sea cucumber, raw (Balatan/Trepang)|0.225|0.051
G113|Shrimp, banana prawn, raw (Hipon, puti)|0.912|0.19
G114|Shrimp, banana prawn, boiled (Hipon, puti, nilaga)|1.044|0.112
G115|Shrimp, freshwater, raw (Ulang)|0.929|0.194
G116|Shrimp, freshwater (small), raw (Hipon, tagunton)|0.979|0.202
G117|Shrimp, giant tiger prawn, raw (Sugpo)|0.929|0.2
G118|Shrimp, giant tiger prawn, head, raw (Sugpo, ulo)|0.738|0.119
G119|Shrimp, greasy back, raw (Hipon, suwahe)|0.778|0.177
G120|Shrimp, greasy back, boiled (Hipon, suwahe, nilaga)|0.84|0.182
G121|Shrimp, sergestid, raw (Alamang)|0.781|0.166
G122|Siganid, javan, raw (Samaral/Streaked spinefoot)|0.891|0.198
G123|Silver-bar fish, raw (Parang-parang/Dorab wolf-herring)|0.871|0.211
G125|Slipmouth, black-finned, raw (Dalangat)|0.883|0.187
G126|Slipmouth, common, raw (Sapsap)|0.908|0.182
G127|Snail, black, raw (Kuhol, itim)|0.788|0.122
G128|Snail, freshwater, raw (Susong pilipit)|0.936|0.094
G129|Snail, golden, raw (Kuhol, kulay ginto)|0.738|0.128
G130|Spadefish, raw (Kitang/Spotted scat)|0.992|0.203
G131|Squid, raw (Pusit)|0.714|0.156
G132|Squid, boiled (Pusit, nilaga)|0.804|0.174
G133|Sting ray, blue-spotted, raw (Dahonan/Dahunan)|0.741|0.183
G134|Sting ray, honeycomb, raw (Paging, bulik)|0.59|0.143
G135|Surgeonfish, blue-lined, raw (Labahita)|0.775|0.178
G136|Swordfish, raw (Malasugi)|1.128|0.192
G137|Tarpon, raw (Buwan-buwan)|0.877|0.208
G138|Ten-pounder, Hawaiian, raw (Bidbid/Hawaiian ladyfish)|0.77|0.188
G139|Therapon, convex-lined, raw (Bagaong)|0.786|0.183
G140|Theraponid, silvery, raw (Ayungin/Silver perch)|0.754|0.184
G141|Terapon, largescaled, raw (Babansi)|0.886|0.208
G142|Threadfin fish, raw (Mamale)|0.808|0.184
G143|Threadfin, fourfinger, raw (Mamale)|0.725|0.179
G144|Threadfin, small-mouth, raw (Mamaleng-bato)|0.806|0.197
G145|Tilapia, raw|1.066|0.181
G146|Tuna, frigate, raw (Tulingan)|1.194|0.24
G147|Tuna, yellow-fin, raw (Tambakol)|1.07|0.236
G148|Whiting, common, raw (Asohos)|0.889|0.211
G149|Amber fish, dried (Tonto, daing)|2.747|0.572
G150|Anchovy, long-jawed, dried (Dilis, tuyo)|3.183|0.69
G151|Anchovy, long-jawed, dried, ground (Dilis, giniling)|3.514|0.82
G152|Fusilier, goldband, dried (Dalagang bukid, daing)|2.145|0.426
G153|Catfish, freshwater, dried (Hito, daing)|2.751|0.456
G154|Catfish, saltwater, dried (Kanduli, daing)|2.008|0.439
G155|Cavalla, banded, dried (Talakitok/Maliputo, daing)|2.182|0.442
G156|Cod, dried (Bakalaw, daing)|2.18|0.518
G157|Crab, mud/mangrove, meat, canned (Alimango laman, de lata)|1.024|0.235
G158|Crevalle, deep-bellied, dried (Salay-salay aso, daing)|2.878|0.436
G159|Croaker, plain, dried (Alakaak, daing)|2.009|0.419
G160|Eel, swamp, dried (Palos, daing)|2.382|0.474
G161|Fish ball|1.213|0.086
G162|Fish ball, fried|2.662|0.103
G163|Fish preparation, quekiam (Kikyam)|1.293|0.042
G164|Flatfish/Brill, rough-scaled, dried (Dapa, tuyo)|2.662|0.547
G165|Flatfish/Brill, rough-scaled, dried (Dapa, daing)|2.007|0.477
G166|Gizzard shad, short-finned, dried (Kabasi, daing)|1.49|0.26
G167|Gizzard shad, short-finned, smoked (Kabasi, tinapa)|1.298|0.266
G168|Goby, flat-headed, dried (Biyang puti, daing)|1.873|0.448
G169|Sinarapan, dried (Tabyos, tuyo)|2.913|0.555
G170|Grouper, whitespotted, dried (Lapu-lapu, daing)|1.576|0.358
G171|Hard-tail, dried (Oriles, daing)|2.191|0.487
G172|Jellyfish, dried (Dikya, tuyo)|0.685|0.072
G173|Lizard fish, common, dried (Kalaso, daing)|1.777|0.415
G174|Mackerel scad, in tomato sauce, canned (Bakutut, sa tomato sauce, de lata)|1.47|0.134
G175|Mackerel, short-bodied, dried (Hasa-hasa, tuyo)|2.017|0.412
G176|Mackerel, short-bodied, smoked (Hasa-hasa, tinapa)|1.39|0.298
G177|Mackerel, Spanish, dried (Tangigi, daing)|1.838|0.41
G178|Mackerel, Indian, dried (Alumahan, daing)|1.928|0.41
G179|Mackerel, Indian, in tomato sauce (Alumahan, sa tomato sauce)|1.029|0.165
G180|Milkfish, dried (Bangus, daing)|4.145|0.512
G181|Milkfish, in natural oil, canned (Bangus, salmon style, de lata)|1.081|0.166
G182|Milkfish, in spiced oil, canned (Bangus, Spanish style, de lata)|2.954|0.158
G183|Milkfish, smoked (Bangus, tinapa)|2.123|0.272
G184|Mudfish/Murrel, striated, dried (Dalag, daing)|2.152|0.457
G185|Mullet, black-finned, dried (Talilong, daing)|1.891|0.313
G186|Mullet, large-scaled, dried (Banak, daing)|1.987|0.454
G187|Bream, doublewhip threadfin, dried (Bisugo, daing)|1.623|0.354
G188|Oyster, dried (Talaba, tuyo)|3.547|0.46
G189|Parrot fish, daisy, dried (Isdang loro, daing)|2.422|0.592
G190|Emperor, pink ear, dried (Bitilla, tuyo)|1.813|0.433
G191|Seabream, goldsilk, dried (Bakokong moro, daing)|1.928|0.401
G192|Red snapper/Malabar, dried (Maya-maya, daing)|2.043|0.45
G193|Runner, rainbow, in oil, canned (Salmon, sa mantika, de lata)|1.914|0.204
G194|Sardine, bombon, dried (Tawilis, tuyo)|1.57|0.262
G195|Sardine, bombon, smoked (Tawilis, tinapa)|1.546|0.31
G196|Sardine, fimbriated, fry, dried (Silinyasi, tuyo)|1.825|0.409
G197|Sardine, fimbriated, fry, dried (Silinyasi, daing)|3.426|0.573
G198|Sardine, fimbriated, smoked (Tabagak, tinapa)|1.684|0.312
G199|Sardine, Indian, dried (Tamban, daing)|1.595|0.374
G200|Sardine, Indian, dried (Tamban, tuyo)|2.152|0.43
G201|Sardine, Indian, smoked (Tamban, tinapa)|1.596|0.3
G202|Sardines, in spiced oil, canned (Sardinas, Spanish style, de lata)|4.383|0.198
G203|Sardines, in tomato sauce, canned (Sardinas, sa tomato sauce, de lata)|0.883|0.097
G204|Sardines, smoked, canned (Sardinas, tinapa, de lata)|1.57|0.29
G205|Scad, big-eye, dried (Matang baka, daing)|1.745|0.398
G206|Scad, big-eye, smoked (Matang baka, tinapa)|1.344|0.255
G207|Scad, round, dried (Galunggong, daing)|1.986|0.411
G208|Scad, round, smoked (Galunggong, tinapa)|1.579|0.316
G209|Sea bass, dried (Apahap, daing)|2.444|0.44
G210|Shrimp, freshwater (small), dried (Tagunton, tuyo)|2.459|0.231
G211|Shrimp, sergestid, dried (Alamang, tuyo)|2.828|0.524
G212|Shrimp, small marine, dried (Hibe)|2.63|0.574
G213|Siganid, javan, dried (Samaral, daing)|1.844|0.425
G215|Slipmouth, common, dried (Sapsap, daing)|1.845|0.36
G216|Slipmouth, common, dried (Sapsap, tuyo)|2.135|0.428
G217|Squid, dried (Pusit, tuyo)|2.888|0.623
G218|Sting ray, honeycomb, dried (Paging, bulik, daing)|2.093|0.49
G219|Surgeonfish, blue-lined, dried (Labahita, daing)|1.856|0.347
G220|Swordfish, dried (Malasugi, daing)|2.5|0.535
G221|Theraponid, silvery, dried (Ayungin, tuyo)|3.399|0.546
G222|Tilapia, dried|3.126|0.606
G223|Tuna adobo, canned|1.404|0.14
G224|Tuna fillet, in soya oil, canned|3.088|0.286
G225|Tuna fillet, in vegetable oil, canned|2.575|0.28
G226|Tuna flakes, in brine, canned|0.954|0.179
G227|Tuna flakes, in vegetable oil, canned|3.087|0.154
G228|Tuna mechado, canned|1.209|0.111
G229|Tuna sardines, in oil, canned|1.833|0.164
G230|Tuna spread, canned|3.312|0.252
G231|Tuna, frigate, dried (Tulingan, daing)|2.512|0.527
G232|Tuna, yellow-fin, dried (Tambakol, daing)|2.297|0.545
H001|Egg, ant, raw (Itlog, langgam)|1.238|0.174
H002|Egg, chicken, white, raw (Itlog, manok, puti)|0.606|0.127
H003|Egg, chicken, whole, raw (Itlog, manok, buo)|1.394|0.123
H004|Egg, chicken, whole, boiled (Itlog, manok, buo, nilaga)|1.664|0.14
H005|Egg, chicken, yolk, raw (Itlog, manok, pula)|3.158|0.143
H006|Egg, duck, white, raw (Itlog, pato, puti)|0.561|0.138
H007|Egg, duck, whole, raw (Itlog, pato, buo)|1.766|0.117
H008|Egg, duck, yolk, raw (Itlog, pato, pula)|3.57|0.164
H010|Egg, quail, raw (Itlog, pugo)|1.534|0.118
H011|Egg, quail, boiled (Itlog, pugo, nilaga)|1.496|0.118
H015|Egg, duck, century (Century egg/Pidan)|2.148|0.125
H016|Egg, duck, fertilized, boiled (Balut, nilaga)|1.716|0.128
H017|Egg, duck, fertilized, embryo (Balut, sisiw)|0.551|0.096
H018|Egg, duck, fertilized, white (Balut, bato)|1.374|0.254
H019|Egg, duck, fertilized, yolk (Balut, pula)|3.516|0.148
H020|Egg, duck, infertile, boiled (Penoy, nilaga)|1.98|0.136
H021|Egg, duck, whole, salted (Itlog, pato, maalat)|1.917|0.136
H022|Egg, quail, pickled (Itlog, pugo, pickled)|1.017|0.081
H023|Egg mass, sea hare (Lukot)|0.166|0.024
J001|Cheese, cheddar, pasteurized, processed|3.223|0.217
J002|Cheese, cottage|0.942|0.132
J003|Cheese, filled|2.974|0.162
J004|Cheese, native (Kesong puti)|2.99|0.132
J005|Cheese, pimiento|3.539|0.199
J006|Cheese, spread|2.098|0.14
J007|Cream (Krema)|2.411|0.023
J008|Ice cream (Sorbetes/Street ice cream)|1.571|0.042
J009|Ice cream, strawberry flavor (Sorbetes, lasang strawberry)|1.825|0.034
J010|Milk drink, cultured|0.706|0.012
J011|Milk drink, reconstituted, strawberry, UHT|0.656|0.029
J012|Milk, buttermilk (Gatas, buttermilk)|0.433|0.035
J013|Milk, carabao (Gatas, kalabaw)|1.243|0.054
J014|Milk, cow (Gatas, baka)|0.648|0.033
J015|Milk, evaporated (Gatas, evaporada)|1.478|0.077
J016|Milk, evaporated, filled (Gatas, evaporada, filled)|1.2|0.076
J017|Milk, goat (Gatas, kambing)|0.725|0.036
J019|Milk, powder, filled, instant (Gatas, pulbos, filled, instant)|5.08|0.262
J020|Milk, powder, full cream (Gatas, pulbos, full cream)|4.797|0.241
J021|Milk, powder, infant formula (Gatas, pulbos, infant formula)|3.89|0.183
J022|Milk, powder, non-fat, instant (Gatas, pulbos, non-fat, instant)|3.61|0.349
J023|Milk, powder, skim (Gatas, pulbos, skim)|3.624|0.408
J024|Milk, recombined (Gatas, recombined)|0.871|0.052
J025|Milk, sweetened, condensed, filled (Gatas, kondensada, filled)|3.342|0.085
J026|Yoghurt|0.833|0.053
K001|Butter (Mantekilya)|7.715|0.005
K002|Coconut milk (Niyog, gata)|3.428|0.055
K003|Fat, pork (Mantika, baboy)|9|0
K004|Margarine (Margarina)|8.303|0.003
K006|Margarine, fortified|8.176|0.001
K007|Mayonnaise|7.151|0.012
K008|Oil, coconut (Langis, niyog)|8.919|0
K009|Oil, corn (Langis, mais)|8.964|0
K010|Oil, fish (Aseyte/aceite, isda)|9|0
K011|Sandwich spread|3.662|0.007
M001|Breadfruit, candied (Rimas, candied)|3.405|0.006
M002|Candy bar, peanut (Matamis na mani)|5.347|0.203
M003|Candy bar, pili nut (Matamis na pili/Mazapan de pili)|5.365|0.057
M004|Candy, custard (Yema)|3.812|0.041
M005|Candy, hard|4.006|0.001
M006|Candy, milk chocolate|5.176|0.098
M007|Candy, pili nut|6.387|0.075
M008|Candy, pulled (Tira-tira)|3.858|0.006
M009|Candy, toffee|3.667|0.022
M010|Carageenan gel, assorted fruit-flavor (Gulaman, may lasang prutas)|1.208|0
M011|Caramelo|3.98|0
M012|Champoy|3.904|0.003
M013|Chocolate, tablea|4.814|0.043
M014|Coco jam (Matamis na bao)|3.77|0.01
M015|Coconut meat, grated, sweetened (Bukayo)|3.989|0.022
M016|Creme custard (Leche flan)|2.279|0.059
M017|Fudge, durian (Pastilyas, durian)|3.578|0.135
M018|Fudge, jackfruit (Pastilyas, langka)|3.579|0.089
M019|Fudge, milk (Pastilyas, gatas)|3.702|0.099
M020|Fudge, yam (Pastilyas, ube)|3.491|0.08
M021|Honey (Pulot-pukyutan)|2.577|0.001
M022|Ice candy|0.66|0
M023|Ice drop|0.822|0.006
M024|Jam, jackfruit & pineapple, canned|1.981|0.007
M025|Jam, mango, canned|2.874|0.009
M026|Jam, pineapple|2.975|0.002
M027|Jam, yam (Halaya, ubi)|2.964|0.071
M028|Jelly, guava|3.452|0
M030|Jelly, pineapple|3.103|0.001
M031|Jelly, strawberry|2.55|0.001
M032|Masareal (Mazareal)|4.84|0.139
M033|Marshmallow|3.171|0.03
M034|Milk chocolate bar, orange crunch|5.351|0.027
M035|Nata de coco, sweetened|1.462|0
M036|Nata de piña, sweetened|1.806|0.001
M037|Peanut brittle|4.934|0.15
M038|Peanut brittle with sesame seed|5.22|0.14
M039|Peanut, milk chocolate-coated (Mani, binalot sa tsokolate gatas)|5.06|0.138
M040|Polvoron|4.692|0.068
M041|Popsicle, chocolate flavor|0.829|0.008
M042|Sugar, brown (Asukal, pula)|3.979|0.001
M043|Sugar, crude, pakaskas (Pakaskas)|3.462|0.022
M044|Sugar, crude, panocha (Panocha)|3.756|0.002
M045|Sugar, powder (Asukal, pulbos/Confectioner's sugar)|4|0
M046|Sugar, white, refined (Asukal, puti, refinado)|3.996|0
M047|Syrup (Arnibal)|3.081|0
M048|Syrup, molasses, cane (Pulot)|2.604|0.018
M049|Tamarind, candied (Sampalok, candied)|3.347|0.004
M050|Wax gourd, candied (Kundol, candied)|3.265|0.002
M051|Sugar, coconut sap (Coco sugar)|3.849|0.012
M052|Syrup, coconut sap (Coco syrup)|3.213|0.01
N001|Bilimbi, dried (Kamyas, tuyo)|4.006|0.114
N002|Bouillon cube, beef (Beef cube)|2.844|0.104
N003|Bouillon cube, chicken (Chicken cube)|3.059|0.153
N004|Catsup, banana|2.206|0.007
N005|Catsup, tomato|1.314|0.016
N006|Clam paste, ginamos (Bagoong tulya, ginamos)|0.692|0.075
N007|Fish paste, anchovy (Bagoong dilis)|1.325|0.1
N008|Fish paste, balatohan (Bagoong balatohan)|1.616|0.081
N009|Fish paste, ginamos (Bagoong isda, ginamos)|1.098|0.234
N010|Fish paste, siganid fry (Bagoong padas)|0.537|0.096
N011|Fish sauce (Patis)|0.487|0.106
N013|Lechon sauce (Litson sarsa)|1.179|0.012
N014|Lemon grass lvs (Tanglad dahon)|1.106|0.014
N015|Lemon grass lvs, boiled (Tanglad dahon, nilaga)|0.567|0.003
N016|Banana, flowers, dried (Saging bulaklak, tuyo)|3.285|0.096
N017|Oyster paste (Bagoong talaba/Sise)|0.542|0.037
N018|Safflower, flowers, dried (Kasubha bulaklak, tuyo)|3.395|0.162
N019|Salt, coarse (Asin, magaspang)|0|0
N020|Shrimp paste (Bagoong hipon)|0.675|0.125
N021|Shrimp paste, alamang (Bagoong hipon, alamang)|0.61|0.124
N022|Shrimp paste, bastos (Bagoong hipon, bastos)|0.568|0.12
N023|Soy sauce (Toyo)|0.749|0.035
N024|Tomato paste|1.117|0.043
N025|Tomato sauce|0.454|0.009
N027|Vinegar, coconut (Suka, niyog)|0.065|0
N028|Vinegar, palm (Suka, sasa)|0.112|0.002
N029|Vinegar, pineapple (Suka, pinya)|0.065|0.001
N030|Worcestershire sauce|0.307|0.007
N031|Shrimp paste, sauteed (Bagoong alamang, ginisa)|4.005|0.102
Q001|Ceylon moss/Agar-agar, in light syrup (Gulaman palamig)|0.557|0
Q002|Choc-flavor drink, prepared|0.795|0.015
Q003|Choc-flavor drink, powder|3.944|0.057
Q004|Choc-flavor drink, UHT|0.781|0.03
Q005|Choc-flavor energy drnk, granules, fortified|4.062|0.11
Q006|Choc-flavor energy drnk, powder, fortified|4.316|0.138
Q007|Choc-flavor food milk, powder|3.986|0.217
Q008|Cocoa, powder, imported (Kakaw, pulbos, imported)|4.739|0.2
Q009|Cocoa, powder, local (Kakaw, pulbos, lokal)|4.646|0.217
Q010|Coconut water (Niyog, tubig)|0.222|0
Q011|Coffee, creamer & sugar (3 in 1)|3.916|0.036
Q012|Coffee, instant, 100% pure|3.285|0.216
Q013|Coffee, roasted|4.063|0.152
Q014|Coffee, soybean, with seed coat|4.415|0.39
Q015|Coffee, soybean, without seed coat|4.922|0.395
Q016|Fruit jce drnk conc, calamansi|2.394|0.002
Q017|Fruit jce drnk conc, grape|2.572|0.002
Q018|Fruit jce drnk conc, grapefruit|2.301|0
Q019|Fruit jce drnk conc, guyabano|1.091|0.003
Q020|Fruit jce drnk conc, mango|0.754|0.002
Q021|Fruit jce drnk conc, orange|2.443|0
Q022|Fruit jce drnk, apple, ttb|0.502|0.001
Q023|Fruit jce drnk, citrus cooler, ttb|0.47|0.001
Q025|Fruit jce drnk, grape, ttpk|0.449|0.002
Q026|Fruit jce drnk, guava, ttpk|0.459|0.001
Q027|Fruit jce drnk, guyabano, btl|0.746|0.001
Q028|Fruit jce drnk, mango, btl|0.574|0.002
Q029|Fruit jce drnk, mango, polyfoil|0.486|0.001
Q030|Fruit jce drnk, mango, ttb|0.494|0.001
Q031|Fruit jce drnk, orange & pineapple, ttb|0.47|0.001
Q032|Fruit jce drnk, orange, btl|0.43|0.002
Q033|Fruit jce drnk, orange, polyfoil|0.494|0.001
Q034|Fruit jce drnk, orange, ttb|0.458|0.001
Q035|Fruit jce drnk, pineapple & lychee, ttb|0.505|0.002
Q036|Fruit jce drnk, pineapple & orange, canned|0.477|0.001
Q037|Fruit jce drnk, pineapple, ttb|0.459|0.002
Q038|Fruit jce drnk, strawberry, polyfoil|0.498|0
Q039|Fruit jce drnk, sugarcane, ttb|0.505|0.002
Q040|Fruit-flavor drnk conc, orange|2.373|0.002
Q041|Fruit-flavor drnk conc, strawberry|2.723|0.001
Q042|Fruit-flavor drnk, powder, orange|4.07|0
Q043|Juice, apple, canned|0.65|0.001
Q044|Juice, calamansi (nectar)|1.496|0.001
Q045|Juice, mango|0.563|0.004
Q046|Juice, orange, unsweetn, canned|0.463|0.007
Q047|Juice, pineapple & grapefruit, canned|0.629|0.012
Q048|Juice, pineapple, canned|0.621|0
Q049|Juice, sugarcane (Katas, tubo)|0.498|0.001
Q050|Juice, tomato, canned|0.246|0.008
Q051|Lemon tea drink, ttb|0.507|0
Q052|Sago in light syrup (Sago palamig)|0.728|0
Q053|Softdrink, cola|0.405|0
Q054|Softdrink, orange flavor|0.464|0
Q055|Soy drink, powder, plain|4.489|0.218
Q056|Soy drnk, powder, corn flavor|4.48|0.194
Q057|Soy drnk, powder, pandan flavor|4.141|0.183
Q058|Soybean milk drink, chocolate-flavor|0.759|0.022
Q059|Soybean milk drnk|0.508|0.026
Q060|Tea lvs, dried (Tsaa dahon, tuyo)|3.57|0.217
Q061|Young coconut (shredded) drnk (Buko palamig)|0.386|0.002
Q062|Tea, prepared with water, no sugar|0.012|0.001
R001|Cheese pimiento sandwich|2.676|0.096
R002|Cheese sandwich|3.018|0.112
R003|Cheeseburger sandwich|2.503|0.112
R004|Steamed bun, mung bean filling (Siopao, munggo)|2.785|0.067
R005|Steamed bun, pork filling (Siopao, baboy)|2.936|0.092
R006|Glutinous rice with mung bean & coconut milk (Ginataang munggo)|1.302|0.018
R007|Hamburger sandwich with coleslaw|2.46|0.121
R008|Hamburger sandwich, regular|2.655|0.14
R009|Meat pie (Empanada)|4.352|0.119
R010|Meat roll (Mechado roll)|3.128|0.104
R011|Rice gruel with chicken (Arroz caldo)|0.628|0.02
R012|Rice gruel with chocolate & milk (Champorado, may gatas)|0.966|0.017
R013|Rice gruel with tripe (Lugaw, may goto)|0.529|0.02
R014|Spaghetti, meat balls & tomato sauce, canned|0.834|0.048
R015|Spaghetti, Vienna sausage & tomato sauce, canned|0.861|0.029
R016|Buko pie|2.66|0.044
R017|Egg pie|2.299|0.096
R018|Halu-halo, canned|2.415|0.023
R019|Halu-halo, with ice|0.815|0.01
R020|Pineapple pie|2.787|0.011
R021|Pizza pie|2.71|0.103
R022|Milk fish, with black beans, canned (Bangus may tawsi, de lata)|2.427|0.186
R023|Spring roll, crab, uncooked (Lumpia, alimango, hindi luto)|2.07|0.058
R024|Spring roll, fish, uncooked (Lumpia, isda, hindi luto)|1.854|0.059
R025|Spring roll, shrimp, uncooked (Lumpia, hipon, hindi luto)|1.998|0.063
R026|Beef & tomato spread, canned|1.929|0.098
R027|Beef caldereta, canned|2.837|0.133
R028|Beef callos, canned|1.437|0.096
R029|Beef curry, canned|1.652|0.095
R030|Beef hamburger with tomato sauce, canned|1.45|0.094
R031|Beef kare-kare, canned|0.635|0.09
R032|Beef roll, mechado, canned|1.399|0.116
R033|Beef roll, morcon, canned|1.872|0.139
R034|Beef steak, canned|1.606|0.096
R035|Beef stew, canned|1.69|0.095
R036|Beef with gravy, canned|1.006|0.121
R037|Beef with mushroom sauce, canned|1.025|0.133
R038|Beef with chickpeas, canned|0.946|0.063
R039|Beef, chili con carne, canned|0.938|0.075
R040|Chicken stew, canned|0.719|0.036
R041|Corned beef hash, canned|1.043|0.084
R042|Duck meat, pato tim, canned (Pato tim, de lata)|1.335|0.11
R045|Meat ball & quail egg, sweet and sour sauce, canned|2.067|0.098
R047|Pork & chicken adobo, canned|1.894|0.145
R050|Pork adobo, canned|2.768|0.103
R051|Pork adobo, with egg, canned|2.606|0.134
R052|Pork afritada, canned (Apritadang baboy, de lata)|1.233|0.063
R053|Pork blood stew, canned (Dinuguan baboy, de lata)|1.546|0.148
R054|Pork humba, canned|1.267|0.071
R055|Pork leg with mushroom sauce, canned|2.709|0.077
R056|Pork leg, mushroom & chestnut, canned|2.276|0.12
R057|Pork leg, pinaksiw, canned|1.877|0.131
R058|Pork pastel, canned|1.472|0.088
R059|Pork with black beans, canned (Baboy may tawsi, de lata)|2.15|0.112
R060|Pork, roasted, pinaksiw, canned (Lechon paksiw, de lata)|2.136|0.128
R061|Roast beef hash, canned|2.008|0.15
R062|Spring roll, beef, uncooked (Lumpia, baka, hindi luto)|2.024|0.076
R063|Spring roll, chicken, uncooked (Lumpia, manok, hindi luto)|2.244|0.057
R064|Spring roll, Shanghai, uncooked (Lumpia, Shanghai, hindi luto)|2.664|0.058
R065|Chicken noodle broth, instant|0.61|0.017
R066|Soup, beans with bacon, condensed, canned|0.502|0.026
R067|Soup, beef & vegetable, canned|0.603|0.033
R068|Soup, bird's nest (nido), condensed, canned|0.453|0.013
R069|Soup, chicken & asparagus, canned|0.198|0.021
R070|Soup, chicken & vegetable, canned|0.327|0.012
R071|Soup, chicken & vegetable, condensed, canned|0.602|0.02
R072|Soup, chicken noodle, canned|0.488|0.026
R073|Soup, corn potage, condensed, canned|0.924|0.035
R074|Soup, cream of asparagus, condensed, canned|0.79|0.018
R075|Soup, cream of chicken, condensed, canned|0.616|0.025
R076|Soup, cream of mushroom, canned|1.019|0.017
R077|Soup, mungbean with shrimp, cooked|0.501|0.031
R078|Soup, noodles & beef, condensed, canned|0.551|0.019
R079|Soup, pansit molo, condensed, canned|0.536|0.024
R081|Soup, sotanghon, condensed|0.27|0.008
R082|Soup, turkey noodle, canned|0.424|0.024
R083|Soup, vegetable alphabet, canned|0.686|0.02
R084|Soup, vegetable, condensed, canned|0.248|0.011
R085|Soup, vermicelli & chicken, condensed, canned|0.38|0.013
R086|Pork & beans, canned|1.054|0.047
R088|Hotcake, prepared, with malunggay powder|2.423|0.053
R089|Polvoron, prepared, with malunggay powder|4.966|0.092
R090|Gelatin drink, with malunggay powder (Jello almond with malunggay powder)|0.628|0.009
R091|Ice candy, prepared, with malunggay powder (Frozen refreshment with malunggay powder)|0.959|0.014
R092|Yacon shake, prepared (Yacon cooler)|0.774|0.002
R093|Carbonara, prepared, with malunggay powder|1.484|0.055
R094|Fruit salad, prepared, with yacon (Yacon salad twister)|0.615|0.004
R095|Macaroni salad, prepared, with yacon (Yacon macaroni salad)|1.905|0.034
R096|Waldorf salad, prepared, with yacon (Yacon, waldorf salad)|1.774|0.018
R097|Anchovy fry omelet, prepared, with malunggay powder (Dulong omelet with malunggay powder)|1.856|0.131
R098|Red snapper fritata, prepared, with malunggay powder (Maya-maya torta with malunggay powder)|2.595|0.153
R099|Chopsuey, prepared, with yacon (Yacon chopsuey)|0.7|0.027
R100|Wonton soup, prepared, with malunggay powder (Pancit molo, with malunggay powder)|0.929|0.05
R101|Pork wonton, prepared, with malunggay powder (Siomai with malunggay powder)|2.17|0.133
R102|Scrambled egg, prepared, with malunggay powder|2.069|0.1
R103|Shanghai pork roll, prepared, with yacon (Yacon lumpiang shanghai)|2.847|0.103
R104|Fried rice mix, with yacon (Yacon-rice medley)|1.404|0.03
R105|Vegetable stir-fry with quail eggs, prepared, with yacon (Yacon with quail eggs)|1.052|0.042
R106|Vegetable soup, prepared, with yacon (Yacon-veggie summer vegetable soup)|0.34|0.016
R107|Vegetable spring roll, fresh, with yacon (Yacon lumpiang sariwa)|1.474|0.038
R108|Pork ball, wrapped (Pork wonton/Pork siomai)|2.979|0.105
T001|Azolla pinnata|0.176|0.014
T002|Baking powder|1.663|0.002
T004|Ceylon moss/Agar-agar bar (Gulaman)|3.111|0.026
T005|Coffee creamer, non-dairy|3.903|0.041
T006|Chlorella|3.509|0.533
T007|Gelatin powder|3.506|0.854
T008|Rice washing (Hugas-bigas)|0.062|0.001
T009|Yeast, baker's, active, dry (Lebadura, baker's, tuyo)|3.625|0.372
T012|Locust (Balang)|1.471|0.137`; if (typeof module !== 'undefined') module.exports = r.DB_FNRI; })(typeof window !== 'undefined' ? window : globalThis);
