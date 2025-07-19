import React from "react";
import "./Services.css";
import SectionHeading from "../SectionHeading/SectionHeading";
import Cards from "../Cards/Cards";
import { FaMobileRetro } from "react-icons/fa6";
import { FaLaptop } from "react-icons/fa";
import { BsTriangle } from "react-icons/bs";
import { RiLayout5Line } from "react-icons/ri";

const Services = () => {
  const cardsData = [
    {
      sno: "01",
      cardTile: "Web Design",
      cardDescription:
        "Creating visually stunning web interfaces that capture your brand's essence. Designing responsive web apps for seamless user experience. With a focus on aesthetics and functionality, I craft web designs that elevate your brand. My designs meet your specific needs and goals.",
      cardIcon: <FaMobileRetro />,
    },
    {
      sno: "02",
      cardTile: "Development",
      cardDescription:
        "Building fast and scalable web apps using latest technologies. Developing robust frontend solutions that drive business results. I deliver high-quality web apps that meet your business needs. Secure, reliable, and scalable web apps.",
      cardIcon: <FaLaptop />,
    },
    {
      sno: "03",
      cardTile: "UI/UX",
      cardDescription:
        "Creating user-centered designs for usability and accessibility. Conducting user research to inform design decisions. Designing intuitive and engaging user interfaces. Enjoyable and effective user experiences.",
      cardIcon: <BsTriangle />,
    },
    {
      sno: "04",
      cardTile: "Maintenance",
      cardDescription:
        "Providing ongoing maintenance for secure and optimal performance. Offering bug fixes and updates. Proactive maintenance meets your evolving business needs. Confidence in your web app's performance.",
      cardIcon: <RiLayout5Line />,
    },
    {
      sno: "05",
      cardTile: "Frontend Development",
      cardDescription:
        "Crafting interactive user interfaces with HTML, CSS, and JavaScript. Leveraging React for fast and scalable web apps. Combining tech expertise with creative vision. Functional and visually appealing web apps.",
      cardIcon: <RiLayout5Line />,
    },
    
  ];

  return (
    <div className="services" id="services">
      <SectionHeading
        tag={"Services"}
        sectionheading={"Services I Offer"}
        headingcss={"headingcss"}
        shapeVisible={true}
      />

      <div className="services-cards">
        {cardsData.map((item, index) => (
          <Cards
            key={index}
            cardNo={item.sno}
            title={item.cardTile}
            description={item.cardDescription}
            icon={item.cardIcon}
          />
        ))}
      </div>
    </div>
  );
};

export default Services;