/* =========================================================
   VEYRA - HOME PAGE JAVASCRIPT
   Voice Assistant | Service Navigation | Language | Input
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const startSpeakingBtn = document.querySelector(
        "#startSpeaking, #start-speaking, .start-speaking, [data-action='voice']"
    );

    const micButton = document.querySelector(
        "#micButton, #mic-button, .mic-button, [data-action='mic']"
    );

    const userInput = document.querySelector(
        "#userInput, #user-input, #requestInput, #request-input, input[type='text'], textarea"
    );

    const sendButton = document.querySelector(
        "#sendButton, #send-button, .send-button, [data-action='send']"
    );

    const voiceTitle = document.querySelector(
        "#voiceTitle, #voice-title"
    );

    const voiceDescription = document.querySelector(
        "#voiceDescription, #voice-description"
    );

    const voiceAnimation = document.querySelector(
        "#voiceAnimation, #voice-animation, .voice-animation"
    );

    const languageButton = document.querySelector(
        "#languageBtn, #language-button, .language-btn, [data-action='language']"
    );

    const languages = [
        { name: "English", code: "en-IN" },
        { name: "हिंदी", code: "hi-IN" },
        { name: "मराठी", code: "mr-IN" }
    ];

    let currentLanguage =
        localStorage.getItem("VEYRA_LANGUAGE") ||
        sessionStorage.getItem("veyra_language") ||
        "en-IN";

    const translations = {

        "en-IN": {
            brand_subtitle: "AI CIVIC ASSISTANT",
            home: "Home",
            my_applications: "My Applications",
            recheck: "Recheck",
            hero_badge: "YOUR PERSONAL AI ASSISTANT",
            hero_title: "Government services,",
            hero_title_highlight: "made simple.",
            hero_description: "Speak naturally. Get guidance. Complete your applications with confidence.",
            voice_title: "How can I help you today?",
            voice_description: "Tap the microphone and speak in your language.",
            start_speaking: "Start Speaking",
            or_type: "OR TYPE YOUR REQUEST",
            request_placeholder: "What government service do you need?",
            section_get_started: "GET STARTED",
            popular_services: "Popular Services",
            explore_all: "Explore all →",
            income_certificate: "Income Certificate",
            income_description: "Apply for your income certificate",
            caste_certificate: "Caste Certificate",
            caste_description: "Get guidance for caste certification",
            domicile_certificate: "Domicile Certificate",
            domicile_description: "Understand your domicile application",
            scholarships: "Scholarships",
            scholarship_description: "Find scholarship application guidance",
            feature_language_title: "Speak Your Language",
            feature_language_description: "Get help in your preferred language.",
            feature_guided_title: "Guided Applications",
            feature_guided_description: "Fill forms step-by-step with AI guidance.",
            feature_recheck_title: "Smart Recheck",
            feature_recheck_description: "Check mistakes before completing your application.",
            footer_tagline: "Your voice. Your way forward.",
            footer_description: "AI assistance for easier access to government services.",
            listening: "Listening...",
            listening_description: "Speak now. I'm listening to your request.",
            voice_success: "Voice captured successfully!",
            voice_success_description: "Your request is ready. Click the arrow to continue.",
            default_voice_title: "How can I help you today?",
            default_voice_description: "Tap the microphone and speak in your language.",
            empty_request: "Please speak or type your government service request.",
            mic_denied: "Microphone permission denied. Please allow microphone access in your browser.",
            no_speech: "I couldn't hear you. Please try speaking again.",
            network_error: "Network error occurred during voice recognition.",
            voice_error: "Voice recognition failed. Please try again.",
            browser_error: "Voice recognition is not supported in this browser. Please use Google Chrome.",
            input_error: "Input field not found.",
            invalid_language: "Invalid language selection.",
            language_title: "Choose your language",
            language_description: "Select your preferred language to continue",
            english_subtitle: "Continue in English",
            hindi_subtitle: "Choose Hindi",
            marathi_subtitle: "Choose Marathi",
            close: "Close"
        },

        "mr-IN": {
            brand_subtitle: "AI नागरिक सहाय्यक",
            home: "मुख्यपृष्ठ",
            my_applications: "माझे अर्ज",
            recheck: "अर्ज तपासणी",
            hero_badge: "तुमचा वैयक्तिक AI सहाय्यक",
            hero_title: "सरकारी सेवा,",
            hero_title_highlight: "आता सोप्या पद्धतीने.",
            hero_description: "तुमच्या भाषेत बोला. मार्गदर्शन मिळवा. आत्मविश्वासाने अर्ज पूर्ण करा.",
            voice_title: "आज मी तुमची कशी मदत करू?",
            voice_description: "मायक्रोफोनवर टॅप करा आणि तुमच्या भाषेत बोला.",
            start_speaking: "बोलायला सुरुवात करा",
            or_type: "किंवा तुमची विनंती लिहा",
            request_placeholder: "तुम्हाला कोणत्या सरकारी सेवेची गरज आहे?",
            section_get_started: "सुरुवात करा",
            popular_services: "लोकप्रिय सेवा",
            explore_all: "सर्व सेवा पहा →",
            income_certificate: "उत्पन्न प्रमाणपत्र",
            income_description: "उत्पन्न प्रमाणपत्रासाठी अर्ज करा",
            caste_certificate: "जात प्रमाणपत्र",
            caste_description: "जात प्रमाणपत्रासाठी मार्गदर्शन मिळवा",
            domicile_certificate: "रहिवासी प्रमाणपत्र",
            domicile_description: "रहिवासी प्रमाणपत्राच्या अर्जाबद्दल माहिती मिळवा",
            scholarships: "शिष्यवृत्ती",
            scholarship_description: "शिष्यवृत्तीसाठी मार्गदर्शन मिळवा",
            feature_language_title: "तुमच्या भाषेत बोला",
            feature_language_description: "तुमच्या पसंतीच्या भाषेत मदत मिळवा.",
            feature_guided_title: "अर्जासाठी मार्गदर्शन",
            feature_guided_description: "AI च्या मदतीने अर्ज टप्प्याटप्प्याने भरा.",
            feature_recheck_title: "स्मार्ट तपासणी",
            feature_recheck_description: "अर्ज पूर्ण करण्यापूर्वी चुका तपासा.",
            footer_tagline: "तुमचा आवाज. तुमचा पुढचा मार्ग.",
            footer_description: "सरकारी सेवांसाठी AI सहाय्य.",
            listening: "ऐकत आहे...",
            listening_description: "आता बोला. मी तुमची विनंती ऐकत आहे.",
            voice_success: "तुमचा आवाज रेकॉर्ड झाला!",
            voice_success_description: "तुमची विनंती तयार आहे. पुढे जाण्यासाठी बटण दाबा.",
            default_voice_title: "आज मी तुमची कशी मदत करू?",
            default_voice_description: "मायक्रोफोनवर टॅप करा आणि तुमच्या भाषेत बोला.",
            empty_request: "कृपया सरकारी सेवेसाठी विनंती बोला किंवा लिहा.",
            mic_denied: "मायक्रोफोनची परवानगी नाकारली. कृपया परवानगी द्या.",
            no_speech: "तुमचा आवाज ऐकू आला नाही. पुन्हा प्रयत्न करा.",
            network_error: "नेटवर्क त्रुटी आली.",
            voice_error: "आवाज ओळखण्यात अडचण आली.",
            browser_error: "व्हॉइस रिकग्निशनसाठी Google Chrome वापरा.",
            input_error: "इनपुट फील्ड सापडले नाही.",
            invalid_language: "भाषेची निवड चुकीची आहे.",
            language_title: "तुमची भाषा निवडा",
            language_description: "पुढे जाण्यासाठी भाषा निवडा.",
            english_subtitle: "इंग्रजी निवडा",
            hindi_subtitle: "हिंदी निवडा",
            marathi_subtitle: "मराठी निवडा",
            close: "बंद करा"
        },

        "hi-IN": {
            brand_subtitle: "AI नागरिक सहायक",
            home: "होम",
            my_applications: "मेरे आवेदन",
            recheck: "दोबारा जाँचें",
            hero_badge: "आपका व्यक्तिगत AI सहायक",
            hero_title: "सरकारी सेवाएँ,",
            hero_title_highlight: "अब आसान तरीके से।",
            hero_description: "अपनी भाषा में बोलें। मार्गदर्शन पाएँ। आत्मविश्वास से आवेदन पूरा करें।",
            voice_title: "आज मैं आपकी क्या मदद कर सकती हूँ?",
            voice_description: "माइक्रोफ़ोन पर टैप करें और अपनी भाषा में बोलें।",
            start_speaking: "बोलना शुरू करें",
            or_type: "या अपना अनुरोध लिखें",
            request_placeholder: "आपको किस सरकारी सेवा की आवश्यकता है?",
            section_get_started: "शुरू करें",
            popular_services: "लोकप्रिय सेवाएँ",
            explore_all: "सभी सेवाएँ देखें →",
            income_certificate: "आय प्रमाणपत्र",
            income_description: "आय प्रमाणपत्र के लिए आवेदन करें",
            caste_certificate: "जाति प्रमाणपत्र",
            caste_description: "जाति प्रमाणपत्र के लिए मार्गदर्शन पाएँ",
            domicile_certificate: "निवास प्रमाणपत्र",
            domicile_description: "निवास प्रमाणपत्र की जानकारी पाएँ",
            scholarships: "छात्रवृत्तियाँ",
            scholarship_description: "छात्रवृत्ति के लिए मार्गदर्शन पाएँ",
            feature_language_title: "अपनी भाषा में बोलें",
            feature_language_description: "अपनी पसंदीदा भाषा में सहायता पाएँ।",
            feature_guided_title: "आवेदन के लिए मार्गदर्शन",
            feature_guided_description: "AI की सहायता से आवेदन चरण-दर-चरण भरें।",
            feature_recheck_title: "स्मार्ट जाँच",
            feature_recheck_description: "आवेदन पूरा करने से पहले गलतियाँ जाँचें।",
            footer_tagline: "आपकी आवाज़। आपका अगला रास्ता।",
            footer_description: "सरकारी सेवाओं के लिए AI सहायता।",
            listening: "सुन रही हूँ...",
            listening_description: "अब बोलें। मैं आपकी बात सुन रही हूँ।",
            voice_success: "आपकी आवाज़ रिकॉर्ड हो गई!",
            voice_success_description: "आपका अनुरोध तैयार है। आगे बढ़ने के लिए बटन दबाएँ।",
            default_voice_title: "आज मैं आपकी क्या मदद कर सकती हूँ?",
            default_voice_description: "माइक्रोफ़ोन पर टैप करें और अपनी भाषा में बोलें।",
            empty_request: "कृपया सरकारी सेवा के लिए अनुरोध बोलें या लिखें।",
            mic_denied: "माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया अनुमति दें।",
            no_speech: "आपकी आवाज़ सुनाई नहीं दी। फिर से बोलें।",
            network_error: "नेटवर्क त्रुटि हुई।",
            voice_error: "आवाज़ पहचानने में समस्या हुई।",
            browser_error: "वॉइस रिकग्निशन के लिए Google Chrome का उपयोग करें।",
            input_error: "इनपुट फ़ील्ड नहीं मिला।",
            invalid_language: "भाषा का चयन गलत है।",
            language_title: "अपनी भाषा चुनें",
            language_description: "आगे बढ़ने के लिए भाषा चुनें।",
            english_subtitle: "अंग्रेज़ी चुनें",
            hindi_subtitle: "हिंदी चुनें",
            marathi_subtitle: "मराठी चुनें",
            close: "बंद करें"
        }
    ,
            // -------------------------------------------------
        // MARATHI
        // -------------------------------------------------

        "mr-IN": {

            brand_subtitle:
                "AI नागरिक सहाय्यक",

            home:
                "मुख्यपृष्ठ",

            my_applications:
                "माझे अर्ज",

            recheck:
                "पुन्हा तपासा",

            hero_badge:
                "तुमचा वैयक्तिक AI सहाय्यक",

            hero_title:
                "सरकारी सेवा,",

            hero_title_highlight:
                "आता सोप्या पद्धतीने.",

            hero_description:
                "नैसर्गिकपणे बोला. मार्गदर्शन मिळवा. आत्मविश्वासाने तुमचे अर्ज पूर्ण करा.",

            voice_title:
                "आज मी तुमची कशी मदत करू?",

            voice_description:
                "मायक्रोफोनवर टॅप करा आणि तुमच्या भाषेत बोला.",

            start_speaking:
                "बोलायला सुरुवात करा",

            or_type:
                "किंवा तुमची विनंती टाइप करा",

            request_placeholder:
                "तुम्हाला कोणत्या सरकारी सेवेची गरज आहे?",

            section_get_started:
                "सुरुवात करा",

            popular_services:
                "लोकप्रिय सेवा",

            explore_all:
                "सर्व सेवा पहा →",

            income_certificate:
                "उत्पन्न प्रमाणपत्र",

            income_description:
                "उत्पन्न प्रमाणपत्रासाठी अर्ज करा",

            caste_certificate:
                "जात प्रमाणपत्र",

            caste_description:
                "जात प्रमाणपत्रासाठी मार्गदर्शन मिळवा",

            domicile_certificate:
                "अधिवास प्रमाणपत्र",

            domicile_description:
                "अधिवास प्रमाणपत्राच्या अर्जाबद्दल माहिती मिळवा",

            scholarships:
                "शिष्यवृत्ती",

            scholarship_description:
                "शिष्यवृत्ती अर्जासाठी मार्गदर्शन मिळवा",

            feature_language_title:
                "तुमच्या भाषेत बोला",

            feature_language_description:
                "तुमच्या पसंतीच्या भाषेत मदत मिळवा.",

            feature_guided_title:
                "अर्जासाठी मार्गदर्शन",

            feature_guided_description:
                "AI च्या मदतीने अर्ज टप्प्याटप्प्याने भरा.",

            feature_recheck_title:
                "स्मार्ट तपासणी",

            feature_recheck_description:
                "अर्ज पूर्ण करण्यापूर्वी चुका तपासा.",

            footer_tagline:
                "तुमचा आवाज. तुमचा पुढचा मार्ग.",

            footer_description:
                "सरकारी सेवांपर्यंत सहज पोहोचण्यासाठी AI सहाय्य.",

            listening:
                "ऐकत आहे...",

            listening_description:
                "आता बोला. मी तुमची विनंती ऐकत आहे.",

            voice_success:
                "तुमचा आवाज यशस्वीपणे रेकॉर्ड झाला!",

            voice_success_description:
                "तुमची विनंती तयार आहे. पुढे जाण्यासाठी बटण दाबा.",

            default_voice_title:
                "आज मी तुमची कशी मदत करू?",

            default_voice_description:
                "मायक्रोफोनवर टॅप करा आणि तुमच्या भाषेत बोला.",

            empty_request:
                "कृपया सरकारी सेवेसाठी तुमची विनंती बोला किंवा टाइप करा.",

            mic_denied:
                "मायक्रोफोनची परवानगी नाकारली आहे. कृपया ब्राउझरमध्ये मायक्रोफोनला परवानगी द्या.",

            no_speech:
                "तुमचा आवाज ऐकू आला नाही. कृपया पुन्हा बोला.",

            network_error:
                "व्हॉइस रिकग्निशन दरम्यान नेटवर्क त्रुटी आली.",

            voice_error:
                "आवाज ओळखण्यात अडचण आली. कृपया पुन्हा प्रयत्न करा.",

            browser_error:
                "या ब्राउझरमध्ये व्हॉइस रिकग्निशन उपलब्ध नाही. कृपया Google Chrome वापरा.",

            input_error:
                "इनपुट फील्ड सापडले नाही.",

            invalid_language:
                "भाषेची निवड चुकीची आहे.",

            language_title:
                "तुमची भाषा निवडा",

            language_description:
                "पुढे जाण्यासाठी तुमची पसंतीची भाषा निवडा.",

            english_subtitle:
                "इंग्रजीमध्ये पुढे जा",

            hindi_subtitle:
                "हिंदी निवडा",

            marathi_subtitle:
                "मराठी निवडा",

            close:
                "बंद करा"
        },
            };

    // =====================================================
    // TRANSLATION FUNCTIONS
    // =====================================================

    function getTranslation(key) {

        const dictionary =
            translations[currentLanguage] ||
            translations["en-IN"];

        return dictionary[key] ||
            translations["en-IN"][key] ||
            key;

    }


    function applyTranslations() {

        const dictionary =
            translations[currentLanguage] ||
            translations["en-IN"];

        document.documentElement.lang =
            currentLanguage;

        // Translate regular text
        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.dataset.i18n;

            if (dictionary[key]) {
                element.textContent = dictionary[key];
            }

        });

        // Translate placeholders
        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

            const key = element.dataset.i18nPlaceholder;

            if (dictionary[key]) {
                element.placeholder = dictionary[key];
            }

        });

    }
        // =====================================================
    // VOICE RECOGNITION
    // =====================================================

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    let recognition = null;

    let isListening = false;


    if (SpeechRecognition) {

        recognition = new SpeechRecognition();

        recognition.lang = currentLanguage;

        recognition.continuous = false;

        recognition.interimResults = true;

        recognition.maxAlternatives = 1;


        // ---------------------------------------------
        // VOICE START
        // ---------------------------------------------

        recognition.onstart = () => {

            isListening = true;

            updateVoiceUI(
                getTranslation("listening"),
                getTranslation("listening_description")
            );

            if (voiceAnimation) {
                voiceAnimation.classList.add("active");
            }

            if (startSpeakingBtn) {
                startSpeakingBtn.textContent =
                    getTranslation("listening");
            }

            if (micButton) {
                micButton.classList.add("listening");
            }

        };


        // ---------------------------------------------
        // VOICE RESULT
        // ---------------------------------------------

        recognition.onresult = (event) => {

            let transcript = "";

            for (
                let i = event.resultIndex;
                i < event.results.length;
                i++
            ) {

                transcript +=
                    event.results[i][0].transcript;

            }

            if (userInput) {
                userInput.value = transcript;
            }

        };


        // ---------------------------------------------
        // VOICE ERROR
        // ---------------------------------------------

        recognition.onerror = (event) => {

            console.error(
                "Voice recognition error:",
                event.error
            );

            isListening = false;
                        resetVoiceUI();

            if (event.error === "not-allowed") {

                showMessage(
                    getTranslation("mic_denied")
                );

            }

            else if (event.error === "no-speech") {

                showMessage(
                    getTranslation("no_speech")
                );

            }

            else if (event.error === "network") {

                showMessage(
                    getTranslation("network_error")
                );

            }

            else if (event.error !== "aborted") {

                showMessage(
                    getTranslation("voice_error")
                );

            }

        };


        // ---------------------------------------------
        // VOICE END
        // ---------------------------------------------

        recognition.onend = () => {

            isListening = false;

            resetVoiceUI();

            if (userInput && userInput.value.trim()) {

                updateVoiceUI(
                    getTranslation("voice_success"),
                    getTranslation("voice_success_description")
                );

            }

            else {

                updateVoiceUI(
                    getTranslation("default_voice_title"),
                    getTranslation("default_voice_description")
                );

            }

        };

    }

    else {

        console.warn(
            "Speech Recognition is not supported in this browser."
        );

    }


    // =====================================================
    // START VOICE RECOGNITION
    // =====================================================

    function startVoiceRecognition() {

        if (!recognition) {

            showMessage(
                getTranslation("browser_error")
            );

            return;

        }

        if (isListening) {

            recognition.stop();

            return;

        }

        recognition.lang = currentLanguage;

        try {

            recognition.start();

        }

        catch (error) {

            console.error(error);

        }

    }


    if (startSpeakingBtn) {
                startSpeakingBtn.addEventListener(
            "click",
            startVoiceRecognition
        );

    }


    if (micButton) {

        micButton.addEventListener(
            "click",
            startVoiceRecognition
        );

    }


    // =====================================================
    // VOICE UI
    // =====================================================

    function updateVoiceUI(title, description) {

        if (voiceTitle) {
            voiceTitle.textContent = title;
        }

        if (voiceDescription) {
            voiceDescription.textContent = description;
        }

    }


    function resetVoiceUI() {

        if (voiceAnimation) {
            voiceAnimation.classList.remove("active");
        }

        if (startSpeakingBtn) {
            startSpeakingBtn.textContent =
                getTranslation("start_speaking");
        }

        if (micButton) {
            micButton.classList.remove("listening");
        }

    }


    // =====================================================
    // SEND REQUEST
    // =====================================================

    async function sendRequest() {

        if (!userInput) {
            showMessage(getTranslation("input_error"));
            return;
        }

        const request = userInput.value.trim();

        if (!request) {
            showMessage(getTranslation("empty_request"));
            userInput.focus();
            return;
        }

        sessionStorage.setItem("veyra_user_request", request);
        sessionStorage.setItem("veyra_language", currentLanguage);
        localStorage.setItem("VEYRA_LANGUAGE", currentLanguage);
        sessionStorage.setItem("veyra_request_time", new Date().toISOString());

        const languageCode = currentLanguage.split("-")[0];

        if (sendButton) {
            sendButton.disabled = true;
            sendButton.textContent = "⏳";
        }

        try {

            const response = await fetch("http://127.0.0.1:8000/chat", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    message: request,

                    language: languageCode,

                    history: JSON.parse(sessionStorage.getItem("veyra_chat_history") || "[]")

                })

            });


            if (!response.ok) {
                throw new Error("Backend connection failed");
            }

const data = await response.json();
const reply = String(data.reply || "").trim();

if (!reply) {
    throw new Error("AI returned an empty reply");
}

let conversationHistory = JSON.parse(
    sessionStorage.getItem("veyra_chat_history") || "[]"
);

conversationHistory.push(
    { role: "user", content: request },
    { role: "assistant", content: reply }
);

sessionStorage.setItem(
    "veyra_chat_history",
    JSON.stringify(conversationHistory.slice(-20))
);

sessionStorage.setItem("veyra_ai_reply", reply);
console.log("VEYRA AI Response:", reply);

            console.log("VEYRA AI Response:", reply);


            // Prepare natural speech
            const cleanReply = reply

                .replace(/```[\s\S]*?```/g, " ")

                .replace(/[*#`_]/g, "")

                .replace(/^\s*[-•]\s*/gm, "")

                .replace(/^\s*\d+[.)]\s*/gm, "")

                .replace(/\//g, " ")

                .replace(/[\r\n]+/g, " ")

                .replace(/\s+/g, " ")

                .trim();


            // VEYRA Sarvam AI Voice
try {

    const ttsResponse = await fetch(
        "http://127.0.0.1:8000/tts",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: cleanReply,
                language: languageCode
            })
        }
    );

    const ttsData = await ttsResponse.json();

    if (!ttsResponse.ok || ttsData.error) {
        throw new Error(ttsData.error || "TTS failed");
    }

    const audio = new Audio(
        "data:audio/mp3;base64," + ttsData.audio
    );

    await audio.play();

    console.log("VEYRA Sarvam Voice Playing 🔊");

} catch (voiceError) {

    console.error("VEYRA Voice Error:", voiceError);

}
        }

        catch (error) {

            console.error("VEYRA AI Error:", error);
            console.error("ERROR DETAILS:", error.message);

            showMessage(
                "VEYRA AI शी कनेक्ट होता आले नाही. Backend सुरू आहे का तपासा."
            );

        }

        finally {

            if (sendButton) {

                sendButton.disabled = false;

                sendButton.textContent = "➤";

            }

        }

    }



    if (sendButton) {

        sendButton.addEventListener(
            "click",
            sendRequest
        );

    }


    // =====================================================
    // ENTER KEY
    // =====================================================

    if (userInput) {

        userInput.addEventListener(
            "keydown",

            (event) => {

                if (event.key === "Enter") {

                    event.preventDefault();

                    sendRequest();

                }

            }

        );

    }


    // =====================================================
    // POPULAR SERVICE CARDS
    // =====================================================

    const serviceCards = document.querySelectorAll(
        ".service-card, .popular-service-card, [data-service]"
    );


    serviceCards.forEach((card) => {

        card.addEventListener("click", () => {

            const serviceName =

                card.dataset.service ||

                card.dataset.name ||

                card.querySelector("h3, h2, .card-title")
                    ?.textContent.trim() ||

                card.textContent.trim();


            sessionStorage.setItem(
                "veyra_selected_service",
                serviceName
            );


            sessionStorage.setItem(
                "veyra_language",
                currentLanguage
            );


            localStorage.setItem(
                "VEYRA_LANGUAGE",
                currentLanguage
            );


            window.location.href =

                "../service-discovery/service.html?service=" +

                encodeURIComponent(serviceName);

        });

    });
        // =====================================================
    // EXPLORE ALL SERVICES
    // =====================================================

    const exploreButton = document.querySelector(
        "#exploreAll, #explore-all, .explore-all, a[href*='service-discovery']"
    );

    if (exploreButton) {

        exploreButton.addEventListener("click", (event) => {

            if (exploreButton.tagName === "A") {
                return;
            }

            event.preventDefault();

            window.location.href =
                "../service-discovery/service.html";

        });

    }


    // =====================================================
    // LANGUAGE SELECTOR
    // =====================================================

    if (languageButton) {

        languageButton.addEventListener(
            "click",
            changeLanguage
        );

    }


    // =====================================================
    // LANGUAGE MODAL
    // =====================================================

    function changeLanguage() {

        const existingModal =
            document.querySelector("#veyra-language-modal");

        if (existingModal) {
            existingModal.remove();
        }


        const modal = document.createElement("div");

        modal.id = "veyra-language-modal";


        modal.innerHTML = `
            <div class="language-modal-box">

                <button
                    class="language-close"
                    id="closeLanguage"
                    aria-label="Close">
                    ✕
                </button>

                <div class="language-modal-icon">
                    🌐
                </div>

                <h2>${getTranslation("language_title")}</h2>

                <p>${getTranslation("language_description")}</p>

                <div class="language-options">

                    <button class="language-option" data-lang="en-IN">

                        <span class="language-letter">A</span>

                        <span>
                            <strong>English</strong>
                            <small>${getTranslation("english_subtitle")}</small>
                        </span>

                    </button>


                    <button class="language-option" data-lang="hi-IN">

                        <span class="language-letter">अ</span>

                        <span>
                            <strong>हिंदी</strong>
                            <small>${getTranslation("hindi_subtitle")}</small>
                        </span>

                    </button>


                    <button class="language-option" data-lang="mr-IN">

                        <span class="language-letter">अ</span>

                        <span>
                            <strong>मराठी</strong>
                            <small>${getTranslation("marathi_subtitle")}</small>
                        </span>

                    </button>

                </div>

            </div>
        `;
                document.body.appendChild(modal);


        // Close button
        modal.querySelector("#closeLanguage").addEventListener(
            "click",
            () => {
                modal.remove();
            }
        );


        // Language selection
        modal.querySelectorAll(".language-option").forEach(button => {

            button.addEventListener("click", () => {

                const selectedCode =
                    button.dataset.lang;

                const language = languages.find(
                    lang => lang.code === selectedCode
                );


                if (!language) {

                    showMessage(
                        getTranslation("invalid_language")
                    );

                    return;

                }


                currentLanguage =
                    language.code;


                // Save language permanently
                localStorage.setItem(
                    "VEYRA_LANGUAGE",
                    currentLanguage
                );


                // Compatibility with existing project
                sessionStorage.setItem(
                    "veyra_language",
                    currentLanguage
                );


                // Change speech recognition language
                if (recognition) {
                    recognition.lang = currentLanguage;
                }


                // Translate complete Home page
                applyTranslations();


                // Update voice text
                updateVoiceUI(
                    getTranslation("default_voice_title"),
                    getTranslation("default_voice_description")
                );


                // Reset voice button
                resetVoiceUI();


                modal.remove();

            });

        });


        // Click outside modal
        modal.addEventListener("click", event => {

            if (event.target === modal) {
                modal.remove();
            }

        });

    }


    // =====================================================
    // NAVIGATION
    // =====================================================

    const navigationLinks = document.querySelectorAll(
        "nav a, .nav-links a, header a"
    );


    navigationLinks.forEach((link) => {

        const text =
            link.textContent.trim().toLowerCase();


        // Recheck
        if (
            text.includes("recheck") ||
            text.includes("अर्ज तपासणी") ||
            text.includes("आवेदन जाँच")
        ) {

            link.addEventListener("click", (event) => {

                event.preventDefault();

                window.location.href =
                    "../recheck/recheck.html";

            });

        }


        // Applications
        if (
            text.includes("my applications") ||
            text.includes("applications") ||
            text.includes("माझे अर्ज") ||
            text.includes("मेरे आवेदन")
        ) {

            link.addEventListener("click", (event) => {

                event.preventDefault();

                window.location.href =
                    "../application-history/history.html";

            });

        }

    });


    // =====================================================
    // MESSAGE
    // =====================================================

    function showMessage(message) {

        alert(message);

    }


    // =====================================================
    // INITIAL LANGUAGE SETTINGS
    // =====================================================

    const savedLanguage =
        localStorage.getItem("VEYRA_LANGUAGE") ||
        sessionStorage.getItem("veyra_language") ||
        "en-IN";


    currentLanguage =
        savedLanguage;


    // Set speech recognition language
    if (recognition) {

        recognition.lang =
            currentLanguage;

    }


    // Apply saved language on page load
    applyTranslations();


    // Update initial voice text
    updateVoiceUI(
        getTranslation("default_voice_title"),
        getTranslation("default_voice_description")
    );


    // Update language button
    if (languageButton) {

        const selectedLanguage = languages.find(
            language => language.code === currentLanguage
        );

        if (selectedLanguage) {

            languageButton.innerHTML =
                "🌐 " + selectedLanguage.name;

        }

    }


    // =====================================================
    // INITIALIZATION COMPLETE
    // =====================================================

    console.log(
        "VEYRA Home Page Initialized Successfully 🚀"
    );

    console.log(
        "Current Language:",
        currentLanguage
    );

});