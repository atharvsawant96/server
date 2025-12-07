import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export const request = async (requirement) => {
  try {
    const response = await axios.post(
      `${process.env.REQUEST_API}`,
      {
        model: `${process.env.REQUEST_MODEL}`,
        messages: requirement,
        },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API}`,
          "Content-Type": "application/json",
        },
      }
    );    
    // console.log(response.data.choices[0].message.content);
    
    return (
      response?.data?.choices[0]?.message?.content|| "No response generated"
    );
  } catch (error) {
    console.log("error during the request", error);
  }
};
