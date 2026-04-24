import React from "react";
import Greeting from "../containers/greeting/Greeting";
import Chatbot from "../containers/chatbot/Chatbot";
import Testimonials from "../containers/testimonials/Testimonials";

export default function Landing() {
  return (
    <>
      <Greeting />
      <Chatbot />
      <Testimonials />
    </>
  );
}
