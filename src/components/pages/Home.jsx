import React, { useState } from "react";
import { FaMinusCircle, FaPlusCircle } from "react-icons/fa";
import FaqData from "../../Data/FaqData";
import Header from "../common/Header";
import Footer from "../common/Footer";
export default function Home() {
  let [openAns, setOpenAns] = useState(0);
  return (

    <>
      <Header />
      <section className="py-12">
        <div className="max-w-[1320px] mx-auto">
          <h1 className="text-4xl font-bold">Home</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Illo suscipit quos consectetur quod nesciunt eos sint quae obcaecati. Iusto est eligendi quae deleniti aliquam repellendus enim dolores nostrum omnis perferendis?
          </p>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Illo suscipit quos consectetur quod nesciunt eos sint quae obcaecati. Iusto est eligendi quae deleniti aliquam repellendus enim dolores nostrum omnis perferendis?
          </p>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Illo suscipit quos consectetur quod nesciunt eos sint quae obcaecati. Iusto est eligendi quae deleniti aliquam repellendus enim dolores nostrum omnis perferendis?
          </p>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Illo suscipit quos consectetur quod nesciunt eos sint quae obcaecati. Iusto est eligendi quae deleniti aliquam repellendus enim dolores nostrum omnis perferendis?
          </p>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Illo suscipit quos consectetur quod nesciunt eos sint quae obcaecati. Iusto est eligendi quae deleniti aliquam repellendus enim dolores nostrum omnis perferendis?
          </p>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Illo suscipit quos consectetur quod nesciunt eos sint quae obcaecati. Iusto est eligendi quae deleniti aliquam repellendus enim dolores nostrum omnis perferendis?
          </p>

        </div>
      </section>
      <section className="py-10 bg-amber-50">
        <h2 className="text-center font-bold text-uppercase text-3xl">
          FAQs About
        </h2>
        <div className="max-w-[1000px] mx-auto mt-5">
          {FaqData.map((obj, index) => {
            return (
              <div key={index} className="border-1 mt-5">
                <h3
                  onClick={() => setOpenAns(obj.id == openAns ? 0 : obj.id)}
                  className="bg-[#2553A2] relative text-white p-3 text-[18px] cursor-pointer"
                >
                  {obj.question}
                  <span className="absolute right-3">
                    {obj.id == openAns ? <FaMinusCircle /> : <FaPlusCircle />}
                  </span>
                </h3>

                <p className={`p-3 ${obj.id == openAns ? "block" : "hidden"}`}>
                  {obj.answer}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      <Footer/>
    </>
  );
}
