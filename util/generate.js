import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export const generate = async (requirement) => {
  try {
    const response = await axios.post(
      process.env.REQUEST_API,
      {
        model: process.env.REQUEST_MODEL,
        messages: requirement,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API}`,
          "Content-Type": "application/json",
        },
      }
    );
    // console.log(response);
    
    let content =
      response?.data?.choices?.[0]?.message?.content ||
      "No response generated";

    // Clean the response to include ONLY Solidity code
    content = content
      .replace(/```solidity/gi, "")
      .replace(/```/g, "")
      .trim();

    return content;
  } catch (error) {
    console.error(
      "Error during the request:",
      error?.response?.data || error?.message || error
    );
    throw error;
  }
};
