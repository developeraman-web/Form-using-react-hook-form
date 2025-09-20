import React, { useEffect, useRef, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaAngleDown } from "react-icons/fa6";
import { ImCross } from "react-icons/im";
function MobileNav({ handleClick, navItems }) {
    const [clickedItemIndex, setClickedItemIndex] = useState(null);
    const [d2Toggle, setD2Toggle] = useState(null);
    const itemClick = (e,index)=>{
      e.preventDefault()
        if(clickedItemIndex === index){
            setClickedItemIndex(null);
            return;
        }
        setClickedItemIndex(index);

    }
    const handleD2Click = (e,index)=>{
      e.preventDefault();
      if(d2Toggle === index){
        setD2Toggle(null);
        return;
      }
      setD2Toggle(index);
    }

  return (
    <div>
      <header>
        <div className="flex justify-between items-center px-2">
          <div className="max-h-12 max-w-16" id="logo">
            <img
              className="w-full h-full hover:scale-105"
              src="https://cdn.thebrandingjournal.com/wp-content/uploads/2019/05/chanel_logo_the_branding_journal.jpg"
              alt=""
            />
          </div>
          <div id="close-nav" onClick={handleClick} className="hover:rotate-90">
            <ImCross />
          </div>
        </div>
      </header>
      <main>
        <div className="flex flex-col mt-3">
          {navItems.map((item, index1) => {
            return (
              <div key={item.href} className="group/d1">
                {item.children ? (
                  <>
                    <button onClick={(e)=>itemClick(e,index1)} className="w-full text-start flex justify-between items-center py-2 px-2 border-b-[0.5px] border-black/60">
                      {item.label}
                      <FaAngleDown />
                    </button>

                    <div id="dropdown1" className={`max-h-0 overflow-y-hidden opacity-0 invisible duration-500 ease-in-out ${index1 === clickedItemIndex ? 'overflow-visible max-h-72 opacity-100 visible my-0.5':''}`}>
                      {item.children.map((item, index2) => {
                        return (
                          <div key={item.href}>
                            {item.children ? (
                              <>
                                <button onClick={(e)=>handleD2Click(e,index2)} className={`w-full text-start flex justify-between items-center py-2 pl-3.5 pr-2 border-b-[0.5px] border-black/60`}>
                                  {item.label}
                                  <FaAngleDown />
                                </button>
                                <div id="dropdow2" className={`max-h-0 overflow-y-hidden opacity-0 invisible duration-500 ease-in-out ${index2 === d2Toggle ? ' my-0.5 overflow-visible max-h-40 opacity-100 visible':''}`}>
                                  {item.children.map((item,index)=>{
                                    return(
                                      <a className="w-full py-2 pl-5 pr-2 border-b-[0.5px] border-black/60" key={item.href} href={item.href}>
                                        {item.label}
                                      </a>
                                    )
                                  })}
                                </div>
                              </>
                            ) : (
                              <>
                                <a
                                  className={`w-full py-2 pl-3.5 pr-2 border-b-[0.5px] border-black/60`}
                                  href={item.href}
                                >
                                  {item.label}
                                </a>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <>
                    <a className="w-full py-2 px-2 border-b-[0.5px] border-black/60" href={item.href}>
                      {item.label}
                    </a>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </main>
      <footer></footer>
    </div>
  );
}
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "About",
      href: "/about",
      children: [
        {
          label: "Our Team",
          href: "/about/team",
          children: [
            {
              label: "Leadership",
              href: "/about/team/leadership",
            },
            {
              label: "Staff",
              href: "/about/team/staff",
            },
          ],
        },
        {
          label: "Our Story",
          href: "/about/story",
        },
      ],
    },
    {
      label: "Services",
      href: "/services",
      children: [
        {
          label: "Web Development",
          href: "/services/web-development",
          children: [
            {
              label: "Frontend",
              href: "/services/web-development/frontend",
            },
            {
              label: "Backend",
              href: "/services/web-development/backend",
            },
          ],
        },
        {
          label: "Mobile Apps",
          href: "/services/mobile-apps",
        },
        {
          label: "UI/UX Design",
          href: "/services/ui-ux",
        },
      ],
    },
    {
      label: "Blog",
      href: "/blog",
      children: [
        {
          label: "Tech",
          href: "/blog/tech",
          children: [
            {
              label: "JavaScript",
              href: "/blog/tech/javascript",
            },
            {
              label: "React",
              href: "/blog/tech/react",
            },
          ],
        },
        {
          label: "Business",
          href: "/blog/business",
        },
      ],
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ];
  const itemRef = useRef([]);
  function setRef(el) {
    itemRef.current.push(el);
  }
  const handleClick = () => {
    setMenuOpen(!menuOpen);
  };
  useEffect(() => {}, []);

  return (
    <header className="py-0.5">
      <div className="container flex justify-between items-center">
        <div id="logo" className="max-h-14 max-w-12 ">
          <img
            className="w-full h-full"
            src="https://cdn.thebrandingjournal.com/wp-content/uploads/2019/05/chanel_logo_the_branding_journal.jpg"
            alt=""
          />
        </div>
        <div id="nav-list-screen" className="md:flex hidden">
          {navItems.map((item, index) => {
            return (
              <div
                ref={(e) => setRef(e)}
                key={item.href}
                className="relative group/d1 flex justify-center items-center"
              >
                <a
                  onClick={(e) => item.children ?? e.preventDefault()}
                  className={`px-2 py-2 mx-3 hover:bg-black hover:text-white duration-200 rounded-2xl text-center ${
                    item.children
                      ? "!flex justify-center items-center gap-x-1"
                      : "block"
                  }`}
                  href={item.href}
                >
                  {item.label} {item.children && <FaAngleDown />}
                </a>

                {item.children && (
                  <div
                    id="dropdown-1"
                    className="bg-white text-black max-w-32 w-[250px] shadow-md absolute left-0 top-full opacity-0 invisible  group-hover/d1:opacity-100 group-hover/d1:visible"
                  >
                    {item.children.map((item, index) => {
                      return (
                        <div key={item.href} className="group/d2">
                          <a
                            className={`px-2 py-2 w-full hover:bg-black hover:text-white duration-200 ${
                              item.children
                                ? "!flex justify-between items-center gap-x-1"
                                : "block"
                            } `}
                            href={item.href}
                          >
                            {item.label} {item.children && <FaAngleDown />}
                          </a>

                          {item.children && (
                            <div
                              id="dropdown-2"
                              className="bg-white text-black max-w-32 w-[250px] shadow-md absolute -left-full top-0 opacity-0 invisible  group-hover/d2:opacity-100 group-hover/d2:visible"
                            >
                              {item.children.map((item, index) => {
                                return (
                                  <div key={item.href}>
                                    <a
                                      className="px-2 py-2 w-full hover:bg-black hover:text-white duration-200 "
                                      href={item.href}
                                    >
                                      {item.label}
                                    </a>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div onClick={handleClick} className="md:hidden block">
          <GiHamburgerMenu />
        </div>
        <div
          className={`fixed left-0 right-0 w-[100%] h-[100vh] top-0 bottom-0 bg-black/60 duration-250 ${
            menuOpen
              ? "translate-x-0 opacity-100"
              : "translate-x-full opacity-0"
          }`}
        ></div>
        <div
          id="nav-list-mobile"
          className={`bg-white h-[100vh] md:w-[40vw] w-[60vw] fixed right-0 top-0 duration-350 overflow-y-scroll ${
            menuOpen
              ? "translate-x-0 opacity-100 delay-100"
              : "translate-x-full opacity-0"
          }`}
        >
          <MobileNav handleClick={handleClick} navItems={navItems} />
        </div>
      </div>
    </header>
  );
}
