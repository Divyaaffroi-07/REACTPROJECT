
import React, { useState } from "react";

const FeedbackPage = () => {
  const [feedback, setFeedback] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const submitFeedback = () => {
    if (feedback.trim() !== "") {
      setIsSubmitted(true);
      setFeedback("");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20, border: "10px", borderRadius: 6, backgroundColor: "pink" }}>
      <h2>Share Your Feedback</h2>
      {!isSubmitted ? (
        <>
          <p>We'd love to hear about your experience!</p>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows={5}
            placeholder="Type your feedback..."
            style={{ width: "100%", padding: 8, marginTop: 8, borderRadius: 4, border: "10 px", fontSize: 16 }}
          />
          <br />
          <button
            onClick={submitFeedback}
            style={{ marginTop: 12, padding: "8px 16px", backgroundColor: "brown", color: "bisque" }}
> Submit
          </button>
        </>
      ) : (
        <p style={{ color: "brown", fontWeight: "bold" }}>Thank you for your feedback! </p>
      )}
    </div>
  );
};

export default FeedbackPage;
