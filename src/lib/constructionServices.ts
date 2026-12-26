export const constructionPath = "/services/construction-site-healthcare";
export const constructionTitle = "Construction Site First Aid & Occupational Health Services in Pune";
export const constructionDescription = "On-site first aid centre setup, nursing staff, ambulance coordination, worker health checkups, safety training and OHC records for construction projects in Pune and PCMC.";
export const constructionPhotos = [
  { src: "/services/construction/site-first-aid-training.webp", alt: "Construction workers attending an on-site first aid awareness session", caption: "On-site first aid awareness", captionMr: "बांधकामस्थळी प्रथमोपचार जनजागृती" },
  { src: "/services/construction/ambulance-coordination.webp", alt: "Site team assisting a stretcher transfer inside an ambulance, with the reclining participant's face out of view", caption: "Ambulance and transfer coordination", captionMr: "रुग्णवाहिका व स्थलांतर समन्वय" },
] as const;

export const constructionServices = [
  {
    title: "First Aid Centre Setup", titleMr: "प्रथमोपचार केंद्राची उभारणी",
    description: "Plan a dedicated first aid area around the site's workforce, working hours and emergency arrangements.", descriptionMr: "कामगारांची संख्या, कामाची वेळ व आपत्कालीन व्यवस्थेनुसार प्रथमोपचार केंद्राची योजना.",
    items: ["First aid centre setup", "First aid equipment and medical supplies", "Emergency medical facility coordination", "First aid stock management"],
    itemsMr: ["प्रथमोपचार केंद्राची उभारणी", "प्रथमोपचार उपकरणे व वैद्यकीय साहित्य", "आपत्कालीन वैद्यकीय सुविधांचा समन्वय", "प्रथमोपचार साहित्याच्या साठ्याचे व्यवस्थापन"],
  },
  {
    title: "On-Site Nursing Staff", titleMr: "बांधकामस्थळी नर्सिंग कर्मचारी",
    description: "Discuss suitable nursing coverage and duties for your project, subject to staff availability and professional scope.", descriptionMr: "कर्मचारी उपलब्धता व व्यावसायिक कार्यक्षेत्रानुसार प्रकल्पासाठी योग्य नर्सिंग सेवा व जबाबदाऱ्यांबद्दल चर्चा करा.",
    items: ["Male and female nursing staff", "12-hour and 24-hour duty arrangements", "Wound dressing and first aid", "BP, blood sugar and basic health monitoring"],
    itemsMr: ["पुरुष व महिला नर्सिंग कर्मचारी", "१२ व २४ तास ड्युटीची व्यवस्था", "जखमेची ड्रेसिंग व प्रथमोपचार", "रक्तदाब, रक्तातील साखर व मूलभूत आरोग्य तपासणी"],
  },
  {
    title: "Ambulance Services", titleMr: "रुग्णवाहिका सेवा",
    description: "Coordinate ambulance requirements and patient transport arrangements for the site.", descriptionMr: "बांधकामस्थळासाठी रुग्णवाहिकेची गरज व रुग्ण वाहतुकीच्या व्यवस्थेचा समन्वय.",
    items: ["24/7 ambulance coordination", "Emergency patient transportation coordination", "Medical emergency support arrangements"],
    itemsMr: ["२४/७ रुग्णवाहिका समन्वय", "आपत्कालीन रुग्ण वाहतुकीचा समन्वय", "वैद्यकीय आपत्कालीन सहाय्याची व्यवस्था"],
  },
  {
    title: "Medical Fitness & Health Checkups", titleMr: "वैद्यकीय तंदुरुस्ती व आरोग्य तपासण्या",
    description: "Arrange worker health assessments with qualified doctors. Fitness certificates depend on the doctor's examination and assessment.", descriptionMr: "पात्र डॉक्टरांकडून कामगारांच्या आरोग्य तपासण्यांची व्यवस्था. तंदुरुस्ती प्रमाणपत्रे डॉक्टरांच्या तपासणी व मूल्यांकनावर अवलंबून असतात.",
    items: ["MBBS doctor visit coordination", "Worker health checkups", "Medical fitness assessment and certificates by qualified doctors"],
    itemsMr: ["एमबीबीएस डॉक्टरांच्या भेटीचा समन्वय", "कामगारांच्या आरोग्य तपासण्या", "पात्र डॉक्टरांकडून वैद्यकीय तंदुरुस्ती मूल्यांकन व प्रमाणपत्रे"],
  },
  {
    title: "Biomedical Waste Management", titleMr: "जैववैद्यकीय कचरा व्यवस्थापन",
    description: "Discuss waste handling arrangements and collection coordination through appropriate authorised providers.", descriptionMr: "योग्य अधिकृत सेवा पुरवठादारांमार्फत कचरा हाताळणी व संकलन व्यवस्थेबद्दल चर्चा करा.",
    items: ["Biomedical waste segregation support", "Collection and disposal coordination", "Biomedical waste record maintenance"],
    itemsMr: ["जैववैद्यकीय कचरा वर्गीकरणासाठी सहाय्य", "संकलन व विल्हेवाटीचा समन्वय", "जैववैद्यकीय कचऱ्याच्या नोंदींची देखभाल"],
  },
  {
    title: "Safety & First Aid Training", titleMr: "सुरक्षा व प्रथमोपचार प्रशिक्षण",
    description: "Build workforce awareness through practical sessions planned with your site team.", descriptionMr: "साइट टीमसोबत नियोजित प्रात्यक्षिक सत्रांद्वारे कामगारांमध्ये जागरूकता वाढवा.",
    items: ["Basic first aid awareness", "CPR training", "Emergency response training", "Mock drills and safety awareness"],
    itemsMr: ["मूलभूत प्रथमोपचार जनजागृती", "सीपीआर प्रशिक्षण", "आपत्कालीन प्रतिसाद प्रशिक्षण", "मॉक ड्रिल व सुरक्षा जनजागृती"],
  },
  {
    title: "OHC Documentation & Record Management", titleMr: "व्यावसायिक आरोग्य केंद्राची कागदपत्रे व नोंद व्यवस्थापन",
    description: "Support your site team with organised occupational health centre (OHC) records. Confirm the documentation required for your project with the responsible site professionals.", descriptionMr: "व्यावसायिक आरोग्य केंद्राच्या (OHC) नोंदी व्यवस्थित ठेवण्यासाठी साइट टीमला सहाय्य. प्रकल्पाला आवश्यक कागदपत्रे जबाबदार साइट व्यावसायिकांसोबत निश्चित करा.",
    items: ["Worker medical records", "First aid treatment register", "Accident and incident records", "Health checkup records", "Documentation support for applicable site requirements"],
    itemsMr: ["कामगारांच्या वैद्यकीय नोंदी", "प्रथमोपचार उपचार नोंदवही", "अपघात व घटना नोंदी", "आरोग्य तपासणी नोंदी", "लागू साइट आवश्यकतांसाठी कागदपत्रांचे सहाय्य"],
  },
] as const;

export const constructionFaqs = [
  { question: "Who can enquire about construction site healthcare?", questionMr: "बांधकामस्थळावरील आरोग्यसेवेसाठी कोण चौकशी करू शकते?", answer: "Construction companies, builders, contractors, industrial teams and infrastructure project managers in Pune and PCMC can discuss site healthcare requirements.", answerMr: "पुणे व पिंपरी-चिंचवडमधील बांधकाम कंपन्या, बिल्डर्स, कंत्राटदार, औद्योगिक टीम व पायाभूत प्रकल्प व्यवस्थापक साइटवरील आरोग्यसेवेबद्दल चर्चा करू शकतात." },
  { question: "What information is needed for a site proposal?", questionMr: "साइट प्रस्तावासाठी कोणती माहिती आवश्यक आहे?", answer: "Share the project location, approximate workforce, shift hours, expected service period and the services you require. We will discuss staffing, equipment, availability and a quotation.", answerMr: "प्रकल्पाचे ठिकाण, अंदाजे कामगार संख्या, शिफ्टची वेळ, अपेक्षित सेवा कालावधी व आवश्यक सेवा सांगा. कर्मचारी, उपकरणे, उपलब्धता व दरपत्रकाबद्दल चर्चा करू." },
  { question: "Can nursing, first aid training and ambulance coordination be planned together?", questionMr: "नर्सिंग, प्रथमोपचार प्रशिक्षण व रुग्णवाहिका समन्वय एकत्र नियोजित करता येईल का?", answer: "Yes. Tell us your combined requirements so we can discuss a suitable site plan. Specific services and schedules are confirmed before work begins.", answerMr: "होय. एकत्रित गरजा कळवा, म्हणजे योग्य साइट योजनेबद्दल चर्चा करता येईल. काम सुरू करण्यापूर्वी नेमक्या सेवा व वेळापत्रक निश्चित केले जाईल." },
] as const;
