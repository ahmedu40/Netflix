import faqs from "../../content/faq.json";
import Subscribe from "../Subscribe";

import Faq from "./Faq";

const Faqs = () => {
  return (
    <div className="my-24">
      <h1 className="my-6 text-center text-3xl font-semibold sm:text-5xl">Frequently Asked question</h1>
{
    faqs.map((faq) => (
        <Faq key={faq.id} {...faq}/>
    ))
}

  <div className="mt-10">
    <Subscribe />
  </div>
    </div>
  )
}

export default Faqs
