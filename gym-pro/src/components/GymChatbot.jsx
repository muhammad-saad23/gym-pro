import ChatBot from "react-chatbotify";

const GymChatbot = () => {
  const flow = {
    start: {
      message: "Welcome to Titan Gym! 👋 Want to see our membership plans?",
      options: ["Yes, please!", "Just looking around"],
      path: "membership_check"
    },
    membership_check: {
      message: (params) => params.userInput === "Yes, please!" 
        ? "Great! Our Basic plan starts at $29/mo. Would you like a free guest pass?" 
        : "No problem! Feel free to explore our programs."
    }
  };

  const settings = {
    theme: { embedded: false, headerColor: "#f97316", sendButtonColor: "#f97316" },
    chatButton: { icon: "💪" }
  };

  return <ChatBot flow={flow} settings={settings} />;
};
export default GymChatbot;