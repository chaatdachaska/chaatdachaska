/* Hindi / English toggle for Chaat Da Chaska.
   Works on every page (billing, kitchen, admin): it swaps the visible text and keeps the English original,
   so nothing the app calculates or saves is ever changed. The choice is remembered on this device.
   Printed tokens (#rcpt / #printArea) are left in English on purpose so the thermal printer never gets Hindi text. */
(function(){
'use strict';
var KEY='rb_lang',lang='en';
try{lang=localStorage.getItem(KEY)==='hi'?'hi':'en'}catch(e){}

/* ---------------- dictionary: exact English text -> Hindi ---------------- */
var D=Object.assign(Object.create(null),{
/* header, tabs, common */
'Billing counter':'बिलिंग काउंटर','Chatpati Cravings – Sorted Here':'चटपटी क्रेविंग्स – सब यहीं','Har Bite Mein Desi Delight!':'हर बाइट में देसी डिलाइट!','Kitchen':'किचन','Admin':'एडमिन','Billing':'बिलिंग','Orders':'ऑर्डर','Customers':'ग्राहक','Coupons':'कूपन','Theme':'थीम','Lock':'लॉक','Language':'भाषा',
'Sections':'सेक्शन','Admin sections':'एडमिन सेक्शन','Switch between light and dark theme':'लाइट / डार्क थीम बदलें',"Today's orders and revenue":'आज के ऑर्डर और बिक्री','Kitchen screen':'किचन स्क्रीन','Admin dashboard':'एडमिन डैशबोर्ड',
'orders today':'ऑर्डर आज','order today':'ऑर्डर आज','Today':'आज','All':'सभी','All time':'अब तक का','7 days':'7 दिन','30 days':'30 दिन','Cancel':'रद्द करें','Close':'बंद करें','Done':'हो गया','Clear':'साफ़ करें','Delete':'हटाएं','Edit':'बदलें','Remove':'हटाएं','remove':'हटाएं','Save':'सेव करें','Name':'नाम','Category':'श्रेणी','Customer':'ग्राहक','Message':'संदेश','optional':'वैकल्पिक','Cash':'नकद','UPI':'UPI','Card':'कार्ड','Total':'कुल','Subtotal':'उप-योग','Discount':'छूट','Coupon':'कूपन','Loyalty points':'लॉयल्टी पॉइंट','Item':'आइटम','Items':'आइटम','Sold':'बिके','Revenue':'बिक्री','Share':'हिस्सा','Status':'स्थिति','Date':'तारीख','When':'कब','Who':'किसने','Action':'काम','Details':'विवरण','Method':'तरीका','Bills':'बिल','Visits':'विज़िट','Spent':'खर्च','Points':'पॉइंट','Code':'कोड','Used':'इस्तेमाल','Offer':'ऑफर','Given':'दिया गया','Sent':'भेजे गए','Token':'टोकन','Pay':'पेमेंट','Sales':'बिक्री','Cost':'लागत','Profit':'मुनाफ़ा','Loss':'नुकसान','Orders & tokens':'ऑर्डर और टोकन','Orders &amp; tokens':'ऑर्डर और टोकन',
'Mon':'सोम','Tue':'मंगल','Wed':'बुध','Thu':'गुरु','Fri':'शुक्र','Sat':'शनि','Sun':'रवि','new':'नया','vs previous':'पिछली अवधि से','Updated':'अपडेट',
/* menu categories + starter menu */
'Chaat':'चाट','Snacks':'स्नैक्स','Drinks':'ड्रिंक्स','Sweets':'मिठाई','Extras':'एक्स्ट्रा','Mains':'मेन कोर्स','Starters':'स्टार्टर','Breads':'ब्रेड','Desserts':'मीठा','Other':'अन्य',
'Tikki':'टिक्की','Golgappe':'गोलगप्पे','Soups':'सूप','Desi Ghee Tikki':'देसी घी टिक्की','Single Tikki':'सिंगल टिक्की','Bharva Golgappe':'भरवां गोलगप्पे','Palak Patta Chaat':'पालक पत्ता चाट','Dahi Bhalle':'दही भल्ले','Bhalla Papdi':'भल्ला पापड़ी','Tomato Soup':'टमाटर सूप','Vegetables Soup':'वेजिटेबल सूप','Bhel Puri':'भेल पुरी','Sev Puri':'सेव पुरी','Papdi Chaat':'पापड़ी चाट','Dahi Puri':'दही पुरी','Pani Puri':'पानी पुरी','Raj Kachori':'राज कचौरी','Aloo Tikki Chaat':'आलू टिक्की चाट','Dahi Bhalla':'दही भल्ला','Samosa Chaat':'समोसा चाट','Aloo Tikki':'आलू टिक्की','Samosa':'समोसा','Kachori':'कचौरी','Vada Pav':'वड़ा पाव','Pav Bhaji':'पाव भाजी','Masala Chai':'मसाला चाय','Cold Coffee':'कोल्ड कॉफ़ी','Sweet Lassi':'मीठी लस्सी','Jaljeera':'जलजीरा','Nimbu Pani':'नींबू पानी','Cold Drink':'कोल्ड ड्रिंक','Mineral Water':'मिनरल वॉटर','Gulab Jamun':'गुलाब जामुन','Jalebi':'जलेबी','Matka Kulfi':'मटका कुल्फी','Extra Papdi':'एक्स्ट्रा पापड़ी','Extra Sev':'एक्स्ट्रा सेव','Extra Dahi':'एक्स्ट्रा दही','Extra Chutney':'एक्स्ट्रा चटनी',

/* ---------------- billing counter ---------------- */
'Search dish or drink':'डिश या ड्रिंक खोजें','Search products':'आइटम खोजें','New item':'नया आइटम','Press Enter to add the first match, or tap any item.':'पहला आइटम जोड़ने के लिए Enter दबाएं, या किसी भी आइटम पर टैप करें।',
'Nothing matches that search. Try another name, or add it with “+ New item”.':'कुछ नहीं मिला। दूसरा नाम खोजें, या “+ नया आइटम” से जोड़ें।','Sold out':'खत्म',
'Current bill':'मौजूदा बिल','No items yet':'अभी कोई आइटम नहीं','No items on this bill yet':'इस बिल में अभी कोई आइटम नहीं','Search above or tap a dish to add it.':'ऊपर खोजें या किसी डिश पर टैप करके जोड़ें।',
'Table or customer':'टेबल या ग्राहक','Table or customer name':'टेबल या ग्राहक का नाम','Complimentary':'फ्री (कॉम्प्लिमेंट्री)','Free items from the full menu':'पूरे मेन्यू से फ्री आइटम','Add free item':'फ्री आइटम जोड़ें','FREE':'फ्री','free':'फ्री',
'Nothing free on this bill. Add a gift item for a loyal customer.':'इस बिल में कुछ फ्री नहीं है। पुराने ग्राहक के लिए गिफ्ट आइटम जोड़ें।',
'Percent':'प्रतिशत','Rupees':'रुपये','Discount value':'छूट की वैल्यू','Coupon code':'कूपन कोड','e.g. INSTA10':'जैसे INSTA10','Remove coupon':'कूपन हटाएं','Decrease':'घटाएं','Increase':'बढ़ाएं','Quantity':'मात्रा','Decrease free quantity':'फ्री मात्रा घटाएं','Increase free quantity':'फ्री मात्रा बढ़ाएं','Free quantity':'फ्री मात्रा',
'Continue to payment':'पेमेंट पर जाएं','Back to order':'ऑर्डर पर वापस','Amount to pay':'देय राशि','Customer WhatsApp number':'ग्राहक का WhatsApp नंबर','Customer name':'ग्राहक का नाम','e.g. Ashish':'जैसे आशीष','Payment method':'पेमेंट का तरीका',
'Cash received':'प्राप्त नकद','Exact':'पूरा','Change to return':'वापस देने वाली चेंज','Generate token':'टोकन बनाएं','Redeem':'रिडीम करें','Go to current bill':'मौजूदा बिल पर जाएं','View bill':'बिल देखें',
'Discard changes':'बदलाव छोड़ें','Cancel order':'ऑर्डर रद्द करें','Changes update the same token. Served orders are locked.':'बदलाव उसी टोकन में अपडेट होंगे। सर्व हो चुके ऑर्डर लॉक रहते हैं।',
'Owner approval':'मालिक की मंज़ूरी','Owner password':'मालिक का पासवर्ड','Approve':'मंज़ूर करें','Price (₹)':'कीमत (₹)','Save item':'आइटम सेव करें','Save coupon':'कूपन सेव करें','Add free items':'फ्री आइटम जोड़ें',
'Tap any item to give it free. It prints on the token as FREE.':'फ्री देने के लिए किसी आइटम पर टैप करें। टोकन पर FREE छपेगा।','Search the full menu':'पूरा मेन्यू खोजें','Nothing matches that search.':'कुछ नहीं मिला।',
'Order placed':'ऑर्डर हो गया','Print token':'टोकन प्रिंट करें','Done · New order':'हो गया · नया ऑर्डर','Send on WhatsApp':'WhatsApp पर भेजें','On desktop? Open WhatsApp Web instead':'कंप्यूटर पर? WhatsApp Web खोलें','No WhatsApp number on this order':'इस ऑर्डर में WhatsApp नंबर नहीं है','Send':'भेजें',
'Print the token for the counter and send the bill on WhatsApp.':'काउंटर के लिए टोकन प्रिंट करें और बिल WhatsApp पर भेजें।','Print the token again so the counter has the latest items.':'काउंटर के लिए टोकन दोबारा प्रिंट करें ताकि नए आइटम दिखें।','Reprint the token or resend the WhatsApp message.':'टोकन दोबारा प्रिंट करें या WhatsApp संदेश फिर से भेजें।',
'Add your UPI ID in Admin → Settings to show a payment QR here.':'यहां पेमेंट QR दिखाने के लिए एडमिन → सेटिंग्स में अपनी UPI ID डालें।','Could not draw the QR. Check the UPI ID in Admin → Settings.':'QR नहीं बन पाया। एडमिन → सेटिंग्स में UPI ID जांचें।',
'Complimentary items':'फ्री दिए गए आइटम',
/* billing: orders / customers / coupons pages */
'Live token queue and order history with reprint and WhatsApp resend.':'लाइव टोकन कतार और ऑर्डर हिस्ट्री — दोबारा प्रिंट और WhatsApp भेजने के साथ।','Search token, name, dish':'टोकन, नाम या डिश खोजें','Search orders':'ऑर्डर खोजें','Avg bill':'औसत बिल','Given free':'फ्री दिया','Served':'सर्व हो गया','Pending':'बाकी','Cancelled':'रद्द','Locked':'लॉक','Restore':'वापस लाएं','Undo':'वापस करें','edited':'बदला गया','WhatsApp sent':'WhatsApp भेजा',
'Open token to reprint':'दोबारा प्रिंट के लिए टोकन खोलें','Reprint token':'टोकन दोबारा प्रिंट करें','WhatsApp resend':'WhatsApp फिर भेजें','Add or remove items, change discount or payment until the order is served':'ऑर्डर सर्व होने तक आइटम, छूट या पेमेंट बदल सकते हैं','Served orders are locked. Tap Undo to edit again.':'सर्व हो चुके ऑर्डर लॉक हैं। बदलने के लिए Undo दबाएं।','Cancel this order':'यह ऑर्डर रद्द करें',
'No orders match.':'कोई ऑर्डर नहीं मिला।','No orders yet. Complete a bill and its token will show up here.':'अभी कोई ऑर्डर नहीं। बिल पूरा करते ही टोकन यहां दिखेगा।',
'Built automatically from orders where a WhatsApp number was entered.':'यह लिस्ट उन ऑर्डर से अपने-आप बनती है जिनमें WhatsApp नंबर डाला गया था।','Repeat customers':'दोबारा आने वाले ग्राहक','Search customers':'ग्राहक खोजें','Search phone or name…':'फ़ोन या नाम खोजें…','No customer matches that search.':'कोई ग्राहक नहीं मिला।','No customers yet. Add a WhatsApp number while taking payment and they will appear here.':'अभी कोई ग्राहक नहीं। पेमेंट लेते समय WhatsApp नंबर डालें, ग्राहक यहां दिखने लगेंगे।',
'Running a sale on Instagram or anywhere else? Create its code here. When a customer shows it, type the code on the bill and the discount applies by itself.':'Instagram या कहीं और ऑफर चला रहे हैं? उसका कोड यहां बनाएं। ग्राहक कोड दिखाए तो बिल में टाइप करें, छूट अपने-आप लग जाएगी।',
'New coupon':'नया कूपन','Edit coupon':'कूपन बदलें','Where is it live?':'यह कहां चल रहा है?','Where is it live? (optional)':'यह कहां चल रहा है? (वैकल्पिक)','Instagram Diwali sale':'Instagram दिवाली सेल','Discount type':'छूट का प्रकार','% off':'% छूट','₹ off':'₹ छूट','Minimum bill (₹)':'न्यूनतम बिल (₹)','Max discount (₹)':'अधिकतम छूट (₹)','0 = no cap':'0 = कोई सीमा नहीं','Valid till':'इस तारीख तक वैध','Valid till (optional)':'इस तारीख तक वैध (वैकल्पिक)','Usage limit':'इस्तेमाल की सीमा','0 = unlimited':'0 = असीमित',
'Switch off':'बंद करें','Switch on':'चालू करें','Live':'चालू','Off':'बंद','Expired':'समाप्त','Used up':'पूरा इस्तेमाल हो गया','No coupons yet. Tap “+ New coupon”, for example INSTA10 for 10% off from your Instagram sale.':'अभी कोई कूपन नहीं। “+ नया कूपन” दबाएं, जैसे Instagram सेल के लिए INSTA10 (10% छूट)।',
'This coupon is switched off':'यह कूपन बंद है','This coupon has reached its usage limit':'इस कूपन की इस्तेमाल सीमा पूरी हो चुकी है','Welcome back':'वापसी पर स्वागत है',
'Too many wrong attempts':'बहुत ज़्यादा गलत कोशिशें','Wrong password':'गलत पासवर्ड',
'Could not save – browser storage is full or blocked':'सेव नहीं हो पाया – ब्राउज़र स्टोरेज भरा है या बंद है','Check the WhatsApp number':'WhatsApp नंबर जांचें','Enter a valid WhatsApp number':'सही WhatsApp नंबर डालें','Changes discarded':'बदलाव छोड़ दिए गए','That code already exists':'यह कोड पहले से मौजूद है','Coupon updated':'कूपन अपडेट हुआ','Invalid price':'गलत कीमत','Served orders are locked. Tap Undo first.':'सर्व हो चुके ऑर्डर लॉक हैं। पहले Undo दबाएं।','This order was already served, so it is locked':'यह ऑर्डर सर्व हो चुका है, इसलिए लॉक है',
'Coupon code needs at least 2 letters or numbers':'कूपन कोड में कम से कम 2 अक्षर या अंक होने चाहिए','Percent must be between 1 and 100':'प्रतिशत 1 से 100 के बीच होना चाहिए','Enter a discount amount':'छूट की राशि डालें','Code needs at least 2 letters or numbers':'कोड में कम से कम 2 अक्षर या अंक होने चाहिए',

/* ---------------- kitchen ---------------- */
'Sound on':'आवाज़ चालू','Sound off':'आवाज़ बंद','Ready / Served':'तैयार / सर्व','No orders waiting':'कोई ऑर्डर इंतज़ार में नहीं','Recently served':'हाल में सर्व हुए','Nothing yet':'अभी कुछ नहीं','just now':'अभी-अभी',

/* ---------------- admin: login ---------------- */
'Admin console · enter your password':'एडमिन कंसोल · अपना पासवर्ड डालें','Admin password':'एडमिन पासवर्ड','Password':'पासवर्ड','Unlock':'खोलें','Forgot password?':'पासवर्ड भूल गए?','First time here. Choose an admin password (6+ characters). Without it nobody can open this console.':'पहली बार आए हैं। एडमिन पासवर्ड चुनें (कम से कम 6 अक्षर)। इसके बिना कोई भी यह कंसोल नहीं खोल पाएगा।',
'New password':'नया पासवर्ड','Repeat password':'पासवर्ड दोबारा डालें','Create password':'पासवर्ड बनाएं','Enter the recovery code you saved when you created the password.':'पासवर्ड बनाते समय जो रिकवरी कोड सेव किया था, वह डालें।','Recovery code':'रिकवरी कोड','Repeat new password':'नया पासवर्ड दोबारा डालें','Reset password':'पासवर्ड रीसेट करें','Back':'वापस',
'Save this recovery code':'यह रिकवरी कोड सेव कर लें','somewhere safe (photo, notebook). It\'s the only way back in if you forget the password. It is shown only once.':'किसी सुरक्षित जगह (फोटो, कॉपी)। पासवर्ड भूलने पर वापस आने का यही एकमात्र तरीका है। यह सिर्फ़ एक बार दिखता है।','I\'ve saved it · Continue':'सेव कर लिया · आगे बढ़ें',
'Use at least 6 characters':'कम से कम 6 अक्षर रखें','The two passwords do not match':'दोनों पासवर्ड एक जैसे नहीं हैं','That recovery code is not right':'यह रिकवरी कोड सही नहीं है','New password needs 6+ characters':'नए पासवर्ड में कम से कम 6 अक्षर चाहिए',

/* ---------------- admin: tabs ---------------- */
'Overview':'ओवरव्यू','Analytics':'एनालिटिक्स','Offers & WhatsApp':'ऑफर और WhatsApp','Menu & Stock':'मेन्यू और स्टॉक','Profit & Loss':'मुनाफ़ा और नुकसान','Daily report':'रोज़ की रिपोर्ट','Settings':'सेटिंग्स','Activity log':'गतिविधि लॉग','Orders &amp; tokens':'ऑर्डर और टोकन',
/* overview */
'Busiest hours':'सबसे व्यस्त घंटे','Orders per hour in this period':'इस अवधि में हर घंटे के ऑर्डर','Top selling items':'सबसे ज़्यादा बिकने वाले आइटम','By quantity sold':'बिकी मात्रा के हिसाब से','Latest orders':'ताज़ा ऑर्डर','Most recent in this period. Manage them in the Orders tab.':'इस अवधि के सबसे नए ऑर्डर। इन्हें ऑर्डर टैब में संभालें।',
'Average bill':'औसत बिल','Profit / Loss':'मुनाफ़ा / नुकसान','Discounts given':'दी गई छूट','Manual, coupons, points':'मैन्युअल, कूपन, पॉइंट','Not counted above':'ऊपर गिनती में नहीं','Revenue − item cost':'बिक्री − आइटम की लागत','Some cost prices missing':'कुछ आइटम की लागत नहीं डाली','Set cost prices in Profit tab':'मुनाफ़ा टैब में लागत मूल्य डालें',
'Today by hour':'आज, घंटे के हिसाब से','Daily, last 60 days at most':'रोज़ का, ज़्यादा से ज़्यादा पिछले 60 दिन','No orders in this period yet.':'इस अवधि में अभी कोई ऑर्डर नहीं।','No data in this period.':'इस अवधि का कोई डेटा नहीं।','No sales in this period.':'इस अवधि में कोई बिक्री नहीं।','No orders yet.':'अभी कोई ऑर्डर नहीं।','No orders in this period.':'इस अवधि में कोई ऑर्डर नहीं।','Running low:':'स्टॉक कम है:','sold out':'खत्म',
/* analytics */
'Revenue trend':'बिक्री का ट्रेंड','Average bill trend':'औसत बिल का ट्रेंड','Revenue ÷ orders for each bar':'हर बार के लिए बिक्री ÷ ऑर्डर','Revenue by weekday':'वार के हिसाब से बिक्री','Which days earn the most':'किस दिन सबसे ज़्यादा कमाई होती है','Payment methods':'पेमेंट के तरीके','Share of revenue and average bill':'बिक्री का हिस्सा और औसत बिल','Rush-hour heatmap':'भीड़ का हीटमैप','Orders by weekday and hour. Darker means busier. Use it to plan staff and prep.':'वार और घंटे के हिसाब से ऑर्डर। गहरा रंग = ज़्यादा भीड़। स्टाफ और तैयारी प्लान करने में काम आता है।',
'Best items by revenue':'बिक्री में सबसे अच्छे आइटम','Share of item sales':'आइटम की बिक्री का हिस्सा','Slow movers':'धीमे बिकने वाले','Menu items that sold least. Consider a combo, an offer or removing them.':'जो आइटम सबसे कम बिके। कॉम्बो, ऑफर या हटाने पर सोचें।','Categories':'श्रेणियां','Which part of the menu earns':'मेन्यू का कौन-सा हिस्सा कमाता है','Often bought together':'अक्सर साथ में खरीदे गए','Pairs of items that appear on the same bill. Good for combo offers.':'एक ही बिल में आने वाले आइटम की जोड़ियां। कॉम्बो ऑफर के लिए अच्छा।',
'New vs returning, and how many bills have a WhatsApp number':'नए बनाम दोबारा आने वाले, और कितने बिल में WhatsApp नंबर है','Coupon results':'कूपन के नतीजे','Did the offers bring sales? Discount given vs sales on those bills':'क्या ऑफर से बिक्री बढ़ी? दी गई छूट बनाम उन बिलों की बिक्री',
'Best day':'सबसे अच्छा दिन','Peak hour':'सबसे व्यस्त घंटा','Best seller':'सबसे ज़्यादा बिकने वाला','Items per bill':'प्रति बिल आइटम','Discount rate':'छूट की दर','Cancellation rate':'रद्द होने की दर','WhatsApp captured':'WhatsApp नंबर मिले','Average items on each bill':'हर बिल में औसत आइटम','of sales given away as discounts':'बिक्री का हिस्सा छूट में गया','of bills have a customer number':'बिलों में ग्राहक का नंबर है','all-time, with a WhatsApp number':'अब तक, WhatsApp नंबर वाले',
'No orders in this period. Pick a longer range above.':'इस अवधि में कोई ऑर्डर नहीं। ऊपर से लंबी अवधि चुनें।','No menu items.':'मेन्यू में कोई आइटम नहीं।','0 – none':'0 – कोई नहीं','Not enough multi-item bills yet.':'अभी कई आइटम वाले बिल कम हैं।','New customers':'नए ग्राहक','Returning customers':'दोबारा आए ग्राहक','No number (walk-in)':'नंबर नहीं (सीधे आए)','Ask for the WhatsApp number at billing: every number is a customer you can message with offers for free.':'बिलिंग के समय WhatsApp नंबर मांगें: हर नंबर एक ऐसा ग्राहक है जिसे आप मुफ़्त में ऑफर भेज सकते हैं।','Disc %':'छूट %','No coupon was used in this period.':'इस अवधि में कोई कूपन इस्तेमाल नहीं हुआ।',
/* orders */
'All statuses':'सभी स्थिति','Filter by status':'स्थिति से छांटें','Search token, name, phone, dish':'टोकन, नाम, फ़ोन या डिश खोजें','Export CSV':'CSV डाउनलोड करें','Cancel order':'ऑर्डर रद्द करें','Cancel order ':'ऑर्डर रद्द करें','Undo served':'सर्व वापस करें',
/* offers */
'Coupons':'कूपन','Create a code for any offer. The cashier types it on the bill and the discount applies by itself. Changes reach an open billing screen instantly.':'किसी भी ऑफर का कोड बनाएं। कैशियर बिल पर कोड टाइप करेगा और छूट अपने-आप लग जाएगी। बदलाव खुली बिलिंग स्क्रीन पर तुरंत पहुंचते हैं।',
'Send an offer on WhatsApp':'WhatsApp पर ऑफर भेजें','1 · Write the message':'1 · संदेश लिखें','Works exactly like the bill you send from the counter: WhatsApp opens with the message ready, you tap Send.':'काउंटर से बिल भेजने जैसा ही: WhatsApp संदेश भरकर खुलता है, आप बस Send दबाएं।','Template':'टेम्पलेट','New offer (with coupon)':'नया ऑफर (कूपन के साथ)','Festival wishes':'त्योहार की शुभकामनाएं','We miss you':'हमें आपकी याद आ रही है','Write my own':'अपना लिखूं','Attach a coupon':'कूपन जोड़ें','(fills {code})':'({code} भरता है)','· use {name} {code} {points}':'· {name} {code} {points} इस्तेमाल करें','Add “Reply STOP to opt out” line':'“बंद करने के लिए STOP लिखें” लाइन जोड़ें','Send test to my number':'मेरे नंबर पर टेस्ट भेजें',
'2 · Choose who gets it':'2 · किसे भेजना है चुनें','Customers come from bills where a WhatsApp number was entered.':'ग्राहक उन बिलों से आते हैं जिनमें WhatsApp नंबर डाला गया था।','Audience':'किसे भेजें','All customers':'सभी ग्राहक','Repeat customers (2+ visits)':'दोबारा आने वाले (2+ विज़िट)','Top 20 spenders':'सबसे ज़्यादा खर्च करने वाले 20','Visited in last 7 days':'पिछले 7 दिन में आए','Not visited for 30+ days':'30+ दिन से नहीं आए','Have loyalty points to use':'जिनके पास इस्तेमाल लायक पॉइंट हैं',
'Untick all':'सब हटाएं','Tick all':'सब चुनें','Send to next ▶':'अगले को भेजें ▶','All sent ✓':'सबको भेज दिया ✓','Sent ✓':'भेज दिया ✓','Opt-out':'संदेश बंद','Customer asked to stop messages':'ग्राहक ने संदेश बंद करने को कहा','Add your number in Settings first':'पहले सेटिंग्स में अपना नंबर डालें',
'WhatsApp allows one chat to open per tap, so you send one by one (it takes a few seconds each). Tap “Send to next” repeatedly, or use the Send button on each row. Don\'t send to people who haven\'t visited you.':'WhatsApp एक टैप में एक ही चैट खोलता है, इसलिए एक-एक करके भेजें (हर एक में कुछ सेकंड)। “अगले को भेजें” बार-बार दबाएं, या हर पंक्ति का Send बटन इस्तेमाल करें। जो लोग आपके यहां कभी नहीं आए उन्हें न भेजें।',
'Recent campaigns':'हाल के कैंपेन','No campaigns sent yet.':'अभी कोई कैंपेन नहीं भेजा।','Restore all':'सबको वापस लाएं','Nobody in this group yet. Customers appear when a bill has a WhatsApp number.':'इस ग्रुप में अभी कोई नहीं। जिस बिल में WhatsApp नंबर होगा, ग्राहक यहां दिखेगा।','Write a message first':'पहले संदेश लिखें',
/* customers (admin) */
'Customers':'ग्राहक','With a WhatsApp number':'WhatsApp नंबर वाले','Avg spend per customer':'प्रति ग्राहक औसत खर्च','Lifetime':'कुल मिलाकर','Not visited 30+ days':'30+ दिन से नहीं आए','Send them an offer':'उन्हें ऑफर भेजें','Loyalty points out':'बाहर बांटे गए पॉइंट','Customer filter':'ग्राहक फ़िल्टर','Repeat (2+ visits)':'दोबारा आने वाले (2+ विज़िट)','Have points':'पॉइंट वाले','Search name or phone':'नाम या फ़ोन खोजें','Last visit':'पिछली विज़िट','Last visit ':'पिछली विज़िट','No customers match. Customers appear when a bill has a WhatsApp number.':'कोई ग्राहक नहीं मिला। जिस बिल में WhatsApp नंबर होगा, ग्राहक वहां से बनता है।',
/* menu & stock */
'Menu manager':'मेन्यू मैनेजर','Add item':'आइटम जोड़ें','Edit names, prices and stock here. The billing counter updates instantly if it\'s open. Old bills keep the price they were sold at. Leave Stock blank to not track an item.':'नाम, कीमत और स्टॉक यहां बदलें। बिलिंग काउंटर खुला हो तो तुरंत अपडेट हो जाता है। पुराने बिलों में वही कीमत रहती है जिस पर बिके थे। किसी आइटम का स्टॉक न गिनना हो तो खाली छोड़ें।','Search menu':'मेन्यू खोजें','Price ₹':'कीमत ₹','Stock':'स्टॉक','(blank = not tracked)':'(खाली = गिनती नहीं)','No items match.':'कोई आइटम नहीं मिला।','No menu yet. Open the billing counter once to load the starter menu, or add an item.':'अभी मेन्यू नहीं है। शुरुआती मेन्यू लोड करने के लिए बिलिंग काउंटर एक बार खोलें, या आइटम जोड़ें।',
/* profit & loss */
'Where the money went':'पैसा कहां गया','Day by day':'दिन-ब-दिन','Sales, item cost and profit for each day in this period':'इस अवधि के हर दिन की बिक्री, आइटम की लागत और मुनाफ़ा','Cost price per item':'हर आइटम का लागत मूल्य','Type what each item costs you to make. The selling price comes from your menu by itself, and profit per item is worked out for you. Changes save as soon as you leave the box.':'हर आइटम बनाने में आपकी जो लागत आती है वह डालें। बिक्री मूल्य मेन्यू से अपने-आप आ जाता है और हर आइटम का मुनाफ़ा खुद निकल जाता है। बॉक्स से बाहर जाते ही बदलाव सेव हो जाता है।',
'Search item':'आइटम खोजें','Only items without cost':'सिर्फ़ बिना लागत वाले आइटम','Selling price':'बिक्री मूल्य','Cost price ₹':'लागत मूल्य ₹','Profit per item':'प्रति आइटम मुनाफ़ा','Margin':'मार्जिन','Total profit':'कुल मुनाफ़ा','Sales (money in)':'बिक्री (आया पैसा)','Cost of items':'आइटम की लागत','Including free items':'फ्री आइटम सहित','Profit margin':'मुनाफ़े का मार्जिन','After all discounts':'सारी छूट के बाद','No sales yet':'अभी कोई बिक्री नहीं','loss':'नुकसान','profit':'मुनाफ़ा',
'Sales at menu price':'मेन्यू कीमत पर बिक्री','Discounts, coupons, points':'छूट, कूपन, पॉइंट','Money collected':'जमा हुआ पैसा','Cost of items sold':'बिके आइटम की लागत','Start here:':'यहां से शुरू करें:','type the cost price of your items in the table below. Until then profit cannot be worked out.':'नीचे टेबल में अपने आइटम का लागत मूल्य डालें। तब तक मुनाफ़ा नहीं निकल सकता।','Enter a valid cost price':'सही लागत मूल्य डालें',
/* daily report */
'Closing report & cash drawer':'क्लोज़िंग रिपोर्ट और कैश दराज','Count the cash at closing. Send the report to yourself on WhatsApp or email.':'बंद करते समय कैश गिनें। रिपोर्ट अपने WhatsApp या ईमेल पर भेजें।','Opening cash ₹':'शुरुआती कैश ₹','Counted cash ₹':'गिना हुआ कैश ₹','Email report':'रिपोर्ट ईमेल करें','Copy':'कॉपी करें','Last 14 days':'पिछले 14 दिन','Day-by-day sales by payment method':'पेमेंट तरीके के हिसाब से रोज़ की बिक्री','No sales in the last 14 days.':'पिछले 14 दिन में कोई बिक्री नहीं।','Cash sales today':'आज की नकद बिक्री','Expected in drawer':'दराज में होना चाहिए','enter opening cash to see expected':'अपेक्षित राशि देखने के लिए शुरुआती कैश डालें','Matches ✓':'बराबर ✓','Report copied':'रिपोर्ट कॉपी हो गई',
/* settings */
'Shop & payments':'दुकान और पेमेंट','Printed on the token and used for UPI QR, reports and low-stock alerts.':'टोकन पर छपता है और UPI QR, रिपोर्ट व कम-स्टॉक अलर्ट में काम आता है।','UPI ID (shows a payment QR for UPI bills)':'UPI ID (UPI बिलों पर पेमेंट QR दिखाता है)','Your WhatsApp number (for the closing report)':'आपका WhatsApp नंबर (क्लोज़िंग रिपोर्ट के लिए)','Admin email (for emailed reports)':'एडमिन ईमेल (ईमेल रिपोर्ट के लिए)','Shop address (printed on token)':'दुकान का पता (टोकन पर छपता है)','Shop phone':'दुकान का फ़ोन','Low-stock alert at or below':'इतने या कम स्टॉक पर अलर्ट','Give points to customers with a WhatsApp number':'WhatsApp नंबर वाले ग्राहकों को पॉइंट दें','Earn % of bill (1 point = ₹1)':'बिल का कितने % पॉइंट मिलें (1 पॉइंट = ₹1)','Redeem from (points)':'कितने पॉइंट से रिडीम हो (पॉइंट)','Save settings':'सेटिंग्स सेव करें',
'Account & security':'अकाउंट और सुरक्षा','This password opens the admin console. The billing counter also asks for it before cancelling orders, giving discounts or changing coupons.':'यह पासवर्ड एडमिन कंसोल खोलता है। ऑर्डर रद्द करने, छूट देने या कूपन बदलने से पहले बिलिंग काउंटर भी यही पासवर्ड मांगता है।','Current password':'मौजूदा पासवर्ड','New password (6+ characters)':'नया पासवर्ड (6+ अक्षर)','Repeat new password':'नया पासवर्ड दोबारा डालें','Change password':'पासवर्ड बदलें','New recovery code':'नया रिकवरी कोड','Auto-lock after no activity':'कोई गतिविधि न होने पर ऑटो-लॉक','5 minutes':'5 मिनट','10 minutes':'10 मिनट','30 minutes':'30 मिनट','1 hour':'1 घंटा',
'The console asks for the password every time it is opened or refreshed, and locks itself when idle. Your sales data stays on this device\'s browser, so also keep the device itself locked.':'कंसोल हर बार खोलने या रीफ़्रेश करने पर पासवर्ड मांगता है और खाली रहने पर खुद लॉक हो जाता है। आपका बिक्री डेटा इसी डिवाइस के ब्राउज़र में रहता है, इसलिए डिवाइस भी लॉक रखें।',
'Backup & restore':'बैकअप और रिस्टोर','All data lives in this browser on this device.':'सारा डेटा इसी डिवाइस के इस ब्राउज़र में रहता है।','Take a backup regularly':'नियमित बैकअप लें','and before clearing browser data or changing devices.':'और ब्राउज़र डेटा मिटाने या डिवाइस बदलने से पहले भी।','Download full backup':'पूरा बैकअप डाउनलोड करें','Restore backup':'बैकअप रिस्टोर करें','The backup does not contain your password. It does contain customer phone numbers, so keep the file private.':'बैकअप में आपका पासवर्ड नहीं होता, लेकिन ग्राहकों के फ़ोन नंबर होते हैं, इसलिए फ़ाइल को निजी रखें।',
'Activity log':'गतिविधि लॉग','Who did what, latest first (last 100)':'किसने क्या किया, सबसे नया पहले (आखिरी 100)','Nothing logged yet.':'अभी कुछ दर्ज नहीं हुआ।',
/* admin toasts */
'Settings saved':'सेटिंग्स सेव हो गईं','CSV downloaded':'CSV डाउनलोड हो गई','No orders to export':'डाउनलोड के लिए कोई ऑर्डर नहीं','Backup downloaded':'बैकअप डाउनलोड हो गया','Backup restored':'बैकअप रिस्टोर हो गया','That is not a valid backup file':'यह सही बैकअप फ़ाइल नहीं है','Current password is wrong':'मौजूदा पासवर्ड गलत है','The new passwords do not match':'नए पासवर्ड एक जैसे नहीं हैं','Password changed. Use it on the billing counter too.':'पासवर्ड बदल गया। बिलिंग काउंटर पर भी यही इस्तेमाल करें।','Type your current password above first':'पहले ऊपर अपना मौजूदा पासवर्ड डालें','Enter a valid price':'सही कीमत डालें','This cannot be empty':'यह खाली नहीं हो सकता','Email looks wrong':'ईमेल गलत लग रहा है','Could not save – storage blocked or full':'सेव नहीं हो पाया – स्टोरेज बंद या भरा है',
/* vendors */
'Suppliers list and phone numbers':'सप्लायर लिस्ट और फ़ोन नंबर','Vendors':'वेंडर्स','Add vendor':'वेंडर जोड़ें','Edit vendor':'वेंडर बदलें','Save changes':'बदलाव सेव करें','Cancel edit':'बदलाव रद्द करें','Keep all your suppliers in one place: who supplies what, their phone number and any notes.':'अपने सभी सप्लायर एक जगह रखें: कौन क्या सप्लाई करता है, फ़ोन नंबर और नोट्स।','Vendor / shop name':'वेंडर / दुकान का नाम','Contact person (optional)':'संपर्क व्यक्ति (वैकल्पिक)','Phone / WhatsApp':'फ़ोन / व्हाट्सऐप','What they supply':'क्या सप्लाई करते हैं','Address / area (optional)':'पता / इलाका (वैकल्पिक)','Notes (optional)':'नोट्स (वैकल्पिक)','Vendor list':'वेंडर लिस्ट','Search vendor, item or phone':'वेंडर, आइटम या फ़ोन खोजें','All suppliers':'सभी सप्लायर','Vendor':'वेंडर','Supplies':'सप्लाई','Contact':'संपर्क','Call':'कॉल','Total vendors':'कुल वेंडर','In your list':'आपकी लिस्ट में','Types of supplies':'सप्लाई के प्रकार','Different categories':'अलग-अलग कैटेगरी','With phone number':'फ़ोन नंबर वाले','Can call or WhatsApp':'कॉल या व्हाट्सऐप कर सकते हैं','Enter the vendor name':'वेंडर का नाम लिखें','Enter what they supply':'लिखें कि वे क्या सप्लाई करते हैं','Enter a valid phone number':'सही फ़ोन नंबर लिखें','Vendor added':'वेंडर जुड़ गया','Vendor updated':'वेंडर अपडेट हो गया','Vendor deleted':'वेंडर हटा दिया','No vendors to export':'डाउनलोड के लिए कोई वेंडर नहीं','No vendors match.':'कोई वेंडर नहीं मिला।','No vendors yet. Add your first supplier using the form.':'अभी कोई वेंडर नहीं। फ़ॉर्म से अपना पहला सप्लायर जोड़ें।','Milk & dairy':'दूध और डेयरी','Vegetables':'सब्ज़ियां','Oil & ghee':'तेल और घी','Spices & masala':'मसाले','Flour & grains':'आटा और अनाज','Chutney & sauces':'चटनी और सॉस','Beverages':'पेय पदार्थ',
/* ---------------- round 2: home, customer details, expenses, net profit ---------------- */
'Home':'होम','Main menu':'मुख्य मेन्यू','Today':'आज','Counter':'काउंटर','Owner area':'मालिक का हिस्सा','These open the admin console and ask for your password.':'ये एडमिन कंसोल खोलते हैं और पासवर्ड मांगते हैं।',
'Orders today':'आज के ऑर्डर','Sales today':'आज की बिक्री','Waiting in kitchen':'किचन में इंतज़ार में','Low stock items':'कम स्टॉक वाले आइटम',
'New bill':'नया बिल','Take an order and generate a token':'ऑर्डर लें और टोकन बनाएं','Live queue, reprint, edit':'लाइव कतार, दोबारा प्रिंट, बदलाव','Orders waiting to be served':'सर्व होने का इंतज़ार करते ऑर्डर','Repeat customers and visits':'दोबारा आने वाले ग्राहक और विज़िट','Offers and discount codes':'ऑफर और छूट कोड',
'Dashboard':'डैशबोर्ड','Sales, top items, busy hours':'बिक्री, टॉप आइटम, व्यस्त घंटे','Cost price, margins, net profit':'लागत मूल्य, मार्जिन, नेट मुनाफ़ा','Daily and monthly costs':'रोज़ और महीने के खर्चे','Prices, items, stock':'कीमत, आइटम, स्टॉक','Closing report and cash drawer':'क्लोज़िंग रिपोर्ट और कैश दराज','UPI, shop details, password, backup':'UPI, दुकान की जानकारी, पासवर्ड, बैकअप','Main menu':'मुख्य मेन्यू',
/* billing: customer details first */
'Customer details':'ग्राहक की जानकारी','Optional, you can add items directly':'वैकल्पिक, सीधे आइटम जोड़ सकते हैं','Fill these before adding items':'आइटम जोड़ने से पहले ये भरें','Customer mobile number':'ग्राहक का मोबाइल नंबर','Mobile number':'मोबाइल नंबर','Takeaway':'टेकअवे','Dine-in table':'टेबल पर (डाइन-इन)','Table number':'टेबल नंबर','Ready, add items':'तैयार, आइटम जोड़ें','Enter the customer name':'ग्राहक का नाम डालें','Enter the customer mobile number':'ग्राहक का मोबाइल नंबर डालें','Check the mobile number (10 digits)':'मोबाइल नंबर जांचें (10 अंक)','Enter the table number':'टेबल नंबर डालें','Main menu':'मुख्य मेन्यू',
/* expenses */
'Expenses':'खर्चे','This month':'इस महीने','Expenses in period':'इस अवधि के खर्चे',"Today's expenses":'आज के खर्चे','This month so far':'इस महीने अब तक','Daily + monthly share':'रोज़ के + महीने का हिस्सा','Daily entries + monthly costs':'रोज़ की एंट्री + महीने के खर्चे','Monthly fixed costs':'महीने के फ़िक्स्ड खर्चे','Running this month':'इस महीने चालू','Fixed cost per day':'रोज़ का फ़िक्स्ड खर्चा','Monthly ÷ days in month':'महीने का खर्चा ÷ महीने के दिन',
'Add daily expense':'रोज़ का खर्चा जोड़ें','Gas, raw material, wages, packaging, transport. Anything you spend on a particular day.':'गैस, कच्चा माल, मज़दूरी, पैकेजिंग, ट्रांसपोर्ट। किसी खास दिन जो भी खर्च हुआ।','Amount ₹':'राशि ₹','Note (optional)':'नोट (वैकल्पिक)','Add expense':'खर्चा जोड़ें','Gas / cylinder':'गैस / सिलेंडर',
'Add monthly fixed expense':'महीने का फ़िक्स्ड खर्चा जोड़ें','Rent, salaries, electricity, internet. The amount is shared equally across the days of each month, so every day\'s profit already carries its share.':'किराया, सैलरी, बिजली, इंटरनेट। राशि महीने के सभी दिनों में बराबर बंट जाती है, इसलिए हर दिन के मुनाफ़े में उसका हिस्सा पहले से शामिल रहता है।','Amount per month ₹':'हर महीने की राशि ₹','Starts from month':'किस महीने से शुरू','Ends in month (optional)':'किस महीने में खत्म (वैकल्पिक)','Add monthly expense':'महीने का खर्चा जोड़ें','Rent':'किराया',
'Monthly fixed expenses':'महीने के फ़िक्स्ड खर्चे','For a bill that changes every month (like electricity), set “Starts from” and “Ends in” to the same month.':'जो बिल हर महीने बदलता है (जैसे बिजली), उसके लिए “शुरू” और “खत्म” एक ही महीना रखें।',
'Where expenses went':'खर्चा कहां गया','Daily entries plus monthly share, by category for this period':'इस अवधि के रोज़ की एंट्री और महीने के हिस्से, श्रेणी के हिसाब से','Daily expense entries':'रोज़ के खर्चे की एंट्री',
'Per month':'हर महीने','Per day':'हर दिन','From':'से','Until':'तक','Ongoing':'चालू है','Running':'चालू','Ended':'खत्म','Starts later':'बाद में शुरू','Stop after this month':'इस महीने के बाद बंद करें','Note':'नोट','Amount':'राशि','Type':'प्रकार','Daily':'रोज़ का','Monthly':'महीने का',
'No monthly expenses yet. Add rent, salaries, electricity and other fixed costs above.':'अभी महीने का कोई खर्चा नहीं। ऊपर किराया, सैलरी, बिजली और दूसरे फ़िक्स्ड खर्चे जोड़ें।','No expenses in this period.':'इस अवधि में कोई खर्चा नहीं।','No daily expenses in this period.':'इस अवधि में रोज़ का कोई खर्चा नहीं।',
'Gas / cylinder':'गैस / सिलेंडर','Raw material':'कच्चा माल','Labour / wages':'मज़दूरी / वेतन','Packaging':'पैकेजिंग','Transport':'ट्रांसपोर्ट','Electricity':'बिजली','Salary':'सैलरी','Repairs':'मरम्मत','Marketing':'मार्केटिंग',
'Expense added':'खर्चा जुड़ गया','Monthly expense added':'महीने का खर्चा जुड़ गया','Expense deleted':'खर्चा हटा दिया','Monthly expense removed':'महीने का खर्चा हटा दिया','Stopped after this month':'इस महीने के बाद बंद कर दिया','Pick the date':'तारीख चुनें','Enter an amount':'राशि डालें','Enter a category':'श्रेणी डालें','Enter a name':'नाम डालें','Pick the starting month':'शुरू का महीना चुनें','End month cannot be before the start month':'खत्म का महीना शुरू के महीने से पहले नहीं हो सकता',
/* net profit */
'Net Profit / Loss':'नेट मुनाफ़ा / नुकसान','Net profit / loss':'नेट मुनाफ़ा / नुकसान','After expenses':'खर्चों के बाद','Add expenses in Expenses tab':'खर्चे टैब में खर्चे जोड़ें','Gross profit':'ग्रॉस मुनाफ़ा','Sales − item cost':'बिक्री − आइटम की लागत','Operating expenses':'चलाने के खर्चे','Net margin':'नेट मार्जिन','Daily expenses':'रोज़ के खर्चे','Monthly expenses (share)':'महीने के खर्चे (हिस्सा)','Net profit':'नेट मुनाफ़ा','Net loss':'नेट नुकसान','Net':'नेट',
'Add your daily and monthly expenses in the Expenses tab to get the exact net profit.':'सही नेट मुनाफ़ा पाने के लिए खर्चे टैब में अपने रोज़ और महीने के खर्चे जोड़ें।',
'Business overview':'व्यापार का सार','Sales, busiest hours and best sellers in one place.':'बिक्री, भीड़ के घंटे और सबसे ज़्यादा बिकने वाले आइटम, सब एक जगह।','Sales analytics':'बिक्री एनालिटिक्स','See what sells, when it sells and who keeps coming back.':'देखें क्या बिकता है, कब बिकता है और कौन बार-बार आता है।','Profit & loss':'मुनाफ़ा और नुकसान','What came in, what went out and what you kept.':'कितना आया, कितना गया और कितना बचा।','Daily spends and monthly fixed costs, tracked together.':'रोज़ के खर्चे और महीने के तय खर्चे, एक साथ।','Your suppliers, their contacts and what you buy from them.':'आपके सप्लायर, उनके नंबर और आप उनसे क्या लेते हैं।','Closing numbers for the day, ready to share on WhatsApp.':'दिन के अंतिम आंकड़े, WhatsApp पर भेजने के लिए तैयार।','Shop details, loyalty points, password and backup.':'दुकान की जानकारी, लॉयल्टी पॉइंट, पासवर्ड और बैकअप।','A record of every change made in this console.':'इस कंसोल में हुए हर बदलाव का रिकॉर्ड।','Shop details':'दुकान की जानकारी','Printed on every token and used for the UPI payment QR.':'हर टोकन पर छपता है और UPI पेमेंट QR में काम आता है।','Reports & alerts':'रिपोर्ट और अलर्ट','Where the closing report is sent, and when to warn about low stock.':'क्लोजिंग रिपोर्ट कहाँ जाएगी और कम स्टॉक की चेतावनी कब आएगी।','Reward regular customers with points they can use on a bill.':'नियमित ग्राहकों को पॉइंट दें जो वे बिल पर इस्तेमाल कर सकें।','Keep a copy of your data safe outside this device.':'अपने डेटा की एक कॉपी इस डिवाइस के बाहर सुरक्षित रखें।','Bill desk':'बिल डेस्क','Menu':'मेन्यू','Reports':'रिपोर्ट्स','More':'और','Select all':'सभी चुनें','Delete selected':'चुने हुए हटाएं','🗑 Delete selected':'🗑 चुने हुए हटाएं','Send offers on WhatsApp':'WhatsApp पर ऑफर भेजें','📣 Send offers on WhatsApp':'📣 WhatsApp पर ऑफर भेजें','📊 Reports':'📊 रिपोर्ट्स','⚙️ Settings':'⚙️ सेटिंग्स','🍳 Kitchen':'🍳 किचन','🏠 Home':'🏠 होम','🔒 Lock':'🔒 लॉक','Main':'मुख्य','Reports and Settings open the admin console and ask for your password.':'रिपोर्ट्स और सेटिंग्स एडमिन कंसोल खोलते हैं और पासवर्ड मांगते हैं।','Items, prices, stock, bulk delete':'आइटम, कीमत, स्टॉक, एक साथ हटाना','Coupons and offer messages':'कूपन और ऑफर संदेश','Sales, analytics, profit & loss, expenses, vendors, daily report':'बिक्री, एनालिटिक्स, मुनाफ़ा-नुकसान, खर्चे, वेंडर्स, डेली रिपोर्ट','UPI, shop details, password, backup, activity log':'UPI, दुकान की जानकारी, पासवर्ड, बैकअप, गतिविधि लॉग','Add menu item':'मेन्यू में आइटम जोड़ें','Save item':'आइटम सेव करें','Stock (optional, blank = not tracked)':'स्टॉक (वैकल्पिक, खाली = ट्रैक नहीं)','(optional, blank = not tracked)':'(वैकल्पिक, खाली = ट्रैक नहीं)','Enter a name and a valid price':'नाम और सही कीमत डालें','Select all shown items':'दिख रहे सभी आइटम चुनें','Selected items':'चुने हुए आइटम','Main sections':'मुख्य सेक्शन','Section pages':'सेक्शन के पेज','Menu and stock (owner password)':'मेन्यू और स्टॉक (ओनर पासवर्ड)'
});

var N=function(x){return D[x]||x};
var NUM='[\\d.,]+';
/* ---------------- patterns for text that contains numbers or names ---------------- */
var R=[
 [/^Bill #(\d+)$/,function(m){return'बिल #'+m[1]}],
 [/^(\d+) items?$/,function(m){return m[1]+' आइटम'}],
 [/^(\d+) left$/,function(m){return m[1]+' बचे'}],
 [/^Only (\d+) (.+) left$/,function(m){return'सिर्फ़ '+m[1]+' '+N(m[2])+' बचे हैं'}],
 [/^(.+) is sold out$/,function(m){return N(m[1])+' खत्म हो गया है'}],
 [new RegExp('^('+NUM+') each$'),function(m){return m[1]+' प्रति'}],
 [new RegExp('^('+NUM+') worth, not charged$'),function(m){return m[1]+' की कीमत, चार्ज नहीं'}],
 [/^Coupon (\S+)$/,function(m){return'कूपन '+m[1]}],
 [/^(\d+) points? available$/,function(m){return m[1]+' पॉइंट उपलब्ध'}],
 [/^(\d+) points?$/,function(m){return m[1]+' पॉइंट'}],
 [/^redeem from (\d+)$/,function(m){return m[1]+' से रिडीम'}],
 [/^Redeeming (\d+) points$/,function(m){return m[1]+' पॉइंट रिडीम हो रहे हैं'}],
 [/^Token #(\d+) generated$/,function(m){return'टोकन #'+m[1]+' बन गया'}],
 [/^Token #(\d+) updated$/,function(m){return'टोकन #'+m[1]+' अपडेट हुआ'}],
 [/^Token #(\d+) cancelled$/,function(m){return'टोकन #'+m[1]+' रद्द हुआ'}],
 [/^Token #(\d+) restored$/,function(m){return'टोकन #'+m[1]+' वापस आया'}],
 [/^Editing token #(\d+)$/,function(m){return'टोकन #'+m[1]+' बदल रहे हैं'}],
 [/^Order placed — token #(\d+)$/,function(m){return'ऑर्डर हो गया — टोकन #'+m[1]}],
 [/^Order updated — token #(\d+)$/,function(m){return'ऑर्डर अपडेट हुआ — टोकन #'+m[1]}],
 [/^Token #(\d+)$/,function(m){return'टोकन #'+m[1]}],
 [/^Welcome back(?:, (.+))?$/,function(m){return'वापसी पर स्वागत है'+(m[1]?', '+m[1]:'')}],
 [/^(\d+) visits?$/,function(m){return m[1]+' विज़िट'}],
 [new RegExp('^('+NUM+') lifetime$'),function(m){return m[1]+' कुल खर्च'}],
 [new RegExp('^('+NUM+') lifetime · last visit (.+)$'),function(m){return m[1]+' कुल खर्च · पिछली विज़िट '+m[2]}],
 [/^last (\d+)d ago$/,function(m){return'पिछली विज़िट '+m[1]+' दिन पहले'}],
 [/^(\d+)d ago$/,function(m){return m[1]+' दिन पहले'}],
 [/^(\d+) min ago$/,function(m){return m[1]+' मिनट पहले'}],
 [/^(\d+) waiting$/,function(m){return m[1]+' इंतज़ार में'}],
 [/^(.+) applied(?: — (.*?))? \(saves (.+)\)$/,function(m){return m[1]+' लागू हुआ'+(m[2]?' — '+m[2]:'')+' ('+m[3]+' की बचत)'}],
 [/^Coupon “(.+)” not found$/,function(m){return'कूपन “'+m[1]+'” नहीं मिला'}],
 [/^This coupon expired on (.+)$/,function(m){return'यह कूपन '+m[1]+' को समाप्त हो गया'}],
 [/^Add (.+) more to use this coupon \(min bill (.+)\)$/,function(m){return'यह कूपन इस्तेमाल करने के लिए '+m[1]+' और जोड़ें (न्यूनतम बिल '+m[2]+')'}],
 [/^Short by (.+)$/,function(m){return m[1]+' कम हैं'}],
 [/^Coupon (.+) created$/,function(m){return'कूपन '+m[1]+' बन गया'}],
 [/^(.+) \((\d+) left\)$/,function(m){return N(m[1])+' ('+m[2]+' बचे)'}],
 [/^(.+) \(sold out\)$/,function(m){return N(m[1])+' (खत्म)'}],
 [/^(\d+(?:\.\d+)?)% off$/,function(m){return m[1]+'% छूट'}],
 [new RegExp('^(₹'+NUM+') off$'),function(m){return m[1]+' छूट'}],
 [new RegExp('^min bill (₹'+NUM+')$'),function(m){return'न्यूनतम बिल '+m[1]}],
 [new RegExp('^max (₹'+NUM+')$'),function(m){return'अधिकतम '+m[1]}],
 [/^till (.+)$/,function(m){return m[1]+' तक'}],
 [/^limit (\d+)$/,function(m){return'सीमा '+m[1]}],
 [/^Used (\d+)×$/,function(m){return m[1]+' बार इस्तेमाल'}],
 [new RegExp('^('+NUM+') given$'),function(m){return m[1]+' दिए गए'}],
 [/^Updated (.+)$/,function(m){return'अपडेट: '+m[1]}],
 [/^Last (\d+) days$/,function(m){return'पिछले '+m[1]+' दिन'}],
 [/^(\d+) orders?$/,function(m){return m[1]+' ऑर्डर'}],
 [/^(\d+) orders? in this hour$/,function(m){return'इस घंटे में '+m[1]+' ऑर्डर'}],
 [/^(\d+) sold$/,function(m){return m[1]+' बिके'}],
 [/^(\d+) bills?$/,function(m){return m[1]+' बिल'}],
 [new RegExp('^('+NUM+') revenue$'),function(m){return m[1]+' की बिक्री'}],
 [new RegExp('^('+NUM+') not counted$'),function(m){return m[1]+' गिनती में नहीं'}],
 [/^(\d+)% of customers$/,function(m){return'ग्राहकों का '+m[1]+'%'}],
 [new RegExp('^Worth (₹'+NUM+')$'),function(m){return m[1]+' के बराबर'}],
 [/^(\d+) selected of (\d+)$/,function(m){return m[2]+' में से '+m[1]+' चुने'}],
 [/^Sent (\d+) of (\d+)$/,function(m){return m[2]+' में से '+m[1]+' को भेजा'}],
 [/^Send to next ▶ \((\d+) left\)$/,function(m){return'अगले को भेजें ▶ ('+m[1]+' बाकी)'}],
 [/^(\d+) customers? opted out and are skipped\.$/,function(m){return m[1]+' ग्राहकों ने संदेश बंद करवाए हैं, उन्हें छोड़ दिया जाएगा।'}],
 [/^Showing latest 150 of (\d+)\. Export CSV for all\.$/,function(m){return m[1]+' में से ताज़ा 150 दिख रहे हैं। सब के लिए CSV डाउनलोड करें।'}],
 [/^(\d+) items? sold in this period (?:has|have) no cost price$/,function(m){return'इस अवधि में बिके '+m[1]+' आइटम की लागत नहीं डाली है'}],
 [/^, so profit shown is a little higher than real\. (\d+) menu items? still need a cost\.$/,function(m){return', इसलिए दिख रहा मुनाफ़ा असली से थोड़ा ज़्यादा है। मेन्यू के '+m[1]+' आइटम की लागत डालनी बाकी है।'}],
 [/^(Profit|Loss) (₹.+)$/,function(m){return(m[1]==='Profit'?'मुनाफ़ा ':'नुकसान ')+m[2]}],
 [/^Excess (.+)$/,function(m){return'ज़्यादा '+m[1]}],
 [/^Short (₹.+)$/,function(m){return'कम '+m[1]}],
 [/^Saved (.+)$/,function(m){return N(m[1])+' सेव हुआ'}],
 [/^Added (.+)$/,function(m){return N(m[1])+' जुड़ गया'}],
 [/^(\d+) selected$/,function(m){return m[1]+' चुने गए'}],
 [/^Deleted (\d+) items?$/,function(m){return m[1]+' आइटम हटाए गए'}],
 [/^Deleted (.+)$/,function(m){return N(m[1])+' हटा दिया गया'}],
 [/^Too many wrong attempts\. Try again in (\d+)s\.$/,function(m){return'बहुत ज़्यादा गलत कोशिशें। '+m[1]+' सेकंड बाद फिर कोशिश करें।'}],
 [/^Too many wrong attempts\. Wait (\d+)s$/,function(m){return'बहुत ज़्यादा गलत कोशिशें। '+m[1]+' सेकंड रुकें'}],
 [/^Table (.+)$/,function(m){return'टेबल '+m[1]}],
 [/^Showing latest 100 of (\d+)\.$/,function(m){return m[1]+' में से ताज़ा 100 दिख रहे हैं।'}],
 [/^(Gross|Net) (profit|loss): (.+)$/,function(m){return(m[1]==='Gross'?'ग्रॉस ':'नेट ')+(m[2]==='profit'?'मुनाफ़ा: ':'नुकसान: ')+m[3]}],
 [/^Auto-lock set to (\d+) minutes$/,function(m){return'ऑटो-लॉक '+m[1]+' मिनट पर सेट हुआ'}]
];
function rule(s){for(var i=0;i<R.length;i++){var m=R[i][0].exec(s);if(m)return R[i][1](m)}return null}

/* ---------------- translate one piece of text ---------------- */
function one(t){
 if(D[t])return D[t];
 var h=rule(t);if(h!=null)return h;
 var m=/^([^\p{L}\p{N}]*)([\s\S]*?)([^\p{L}\p{N}]*)$/u.exec(t),pre=m[1],core=m[2],suf=m[3];
 if(core&&core!==t){
  if(D[core])return pre+D[core]+suf;
  h=rule(core);if(h!=null)return pre+h+suf;
  var q=/^(\d+\s*×\s*)(.+)$/.exec(core);if(q&&D[q[2]])return pre+q[1]+D[q[2]]+suf;
 }else{var q2=/^(\d+\s*×\s*)(.+)$/.exec(t);if(q2&&D[q2[2]])return q2[1]+D[q2[2]]}
 return null}
function all(t){
 var h=one(t);if(h!=null)return h;
 var parts=t.split(/( · |; |, )/);
 if(parts.length>1){var ch=false,out=parts.map(function(p,i){if(i%2)return p;var x=one(p);if(x!=null){ch=true;return x}return p});return ch?out.join(''):null}
 return null}
function tr(raw){
 var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(raw),t=m[2];
 if(!t||!/\p{L}/u.test(t))return null;
 var h=all(t);return h==null?null:m[1]+h+m[3]}

/* ---------------- apply to the page (and keep up with changes) ---------------- */
var SKIP='script,style,textarea,#rcpt,#printArea,#lang,#lang2,[translate="no"]';
function skip(el){return!el||(el.closest&&el.closest(SKIP))}
var tStore=new WeakMap(),aStore=new WeakMap();
function txt(n){
 var el=n.parentNode;if(skip(el))return;
 var cur=n.nodeValue,rec=tStore.get(n);
 if(rec&&cur===rec.hi){if(lang==='en'){n.nodeValue=rec.en;tStore.delete(n)}return}
 if(rec)tStore.delete(n);
 if(lang!=='hi')return;
 var hi=tr(cur);if(hi!=null&&hi!==cur){tStore.set(n,{en:cur,hi:hi});n.nodeValue=hi}}
var ATTRS=['placeholder','title','aria-label'];
function attr(el,name){
 if(skip(el))return;var v=el.getAttribute(name);if(v==null)return;
 var st=aStore.get(el)||{},rec=st[name];
 if(rec&&v===rec.hi){if(lang==='en'){el.setAttribute(name,rec.en);delete st[name]}return}
 if(rec)delete st[name];
 if(lang!=='hi')return;
 var hi=tr(v);if(hi!=null&&hi!==v){st[name]={en:v,hi:hi};aStore.set(el,st);el.setAttribute(name,hi)}}
function walk(root){
 if(root.nodeType===3){txt(root);return}
 if(root.nodeType!==1)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
 while((n=w.nextNode()))list.push(n);
 list.forEach(txt);
 var els=root.querySelectorAll('[placeholder],[title],[aria-label]');
 ATTRS.forEach(function(a){if(root.hasAttribute&&root.hasAttribute(a))attr(root,a)});
 for(var i=0;i<els.length;i++)ATTRS.forEach(function(a){if(els[i].hasAttribute(a))attr(els[i],a)})}
var mo=new MutationObserver(function(recs){
 for(var i=0;i<recs.length;i++){var r=recs[i];
  if(r.type==='characterData')txt(r.target);
  else if(r.type==='attributes')attr(r.target,r.attributeName);
  else r.addedNodes.forEach(function(n){walk(n)})}});
var EN_TITLE=document.title;
function apply(){
 document.documentElement.lang=lang==='hi'?'hi':'en';
 document.title=lang==='hi'?(tr(EN_TITLE)||EN_TITLE):EN_TITLE;
 walk(document.body);
 ['lang','lang2'].forEach(function(id){var b=document.getElementById(id);if(b)b.textContent=lang==='hi'?'English':'हिंदी'})}
function setLang(l){lang=l;try{localStorage.setItem(KEY,l)}catch(e){}apply()}

/* Devanagari looks wrong with wide letter-spacing; keep the shop's codes and tokens spaced as designed */
var st=document.createElement('style');
st.textContent='html[lang=hi] body *:not(.rcode):not(.kcode):not(input){letter-spacing:normal!important}html[lang=hi] body{line-height:1.55}';
document.head.appendChild(st);

function init(){
 ['lang','lang2'].forEach(function(id){var b=document.getElementById(id);if(b)b.onclick=function(){setLang(lang==='hi'?'en':'hi')}});
 apply();
 mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
 addEventListener('storage',function(e){if(e.key===KEY){lang=e.newValue==='hi'?'hi':'en';apply()}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.CCC_LANG={get:function(){return lang},set:setLang};
})();
