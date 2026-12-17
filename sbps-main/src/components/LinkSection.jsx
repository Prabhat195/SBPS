import React from "react";

const LinkSection = () => {
  const Sections = [
    {
      text: "Fee Structure",
      url: "https://drive.google.com/uc?export=download&id=1ScLgpe24AnzA6-XSUYY6yBNLXQaeLjKe",
    },
    {
      text: "SBPS Prospectus",
      url: "https://drive.google.com/file/d/1yY81LVtZziUrHRK-Rh9ImJ1J18l_6xjN/view?usp=drivesdk",
    },
    {
      text: "SBPS Vision",
      url: "#",
    },
    {
      text: "SBPS Curriculum",
      url: "https://drive.google.com/file/d/1yaeyeP2lXw0EyJKDJLRVuMO7pLBz83pw/view?usp=drivesdk",
    },
  ];
  return (
    <>
      <div className="sm:container px-5 mx-auto my-2">
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 items-center">
          {Sections.map((item, index) => (
            <a key={index} href={item?.url}>
              <li className="p-2 w-fit border rounded-lg cursor-pointer hover:bg-blue-200 bg-indigo-100">
                {item?.text}
              </li>
            </a>
          ))}
        </ul>
      </div>
    </>
  );
};

export default LinkSection;
