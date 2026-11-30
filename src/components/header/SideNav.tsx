import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faMagnifyingGlass, faXmark } from "@fortawesome/free-solid-svg-icons";
import Transition from "react-transition-group/Transition";
import { useRef, useState } from "react";
import burger from "../../assists/icons/burger.svg";
import { Button } from "../../Ui";
import profile from "../../../src/assists/images/placeholder-profile.jpg";
import CartBadge from "../CartBadge";
import LoggedInIcons from "./LoggedInIcons";
import { useUserAuth } from "../../setup/context/user-auth-context";

const SideNav = () => {
  const [isNavShown, setIsNavShown] = useState(false);

  const { user, logOut } = useUserAuth();
  const navigate = useNavigate();

  const signOut = async () => {
    try {
      await logOut();
      isNavHideHandler();
      navigate("/");
    } catch {
      // sign-out failed (e.g. offline); the menu stays open
    }
  };

  const transitionRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isNavShowHandler = () => {
    setIsNavShown(true);
  };

  const isNavHideHandler = () => {
    setIsNavShown(false);
  };

  return (
    <div className="altNav lg:hidden flex">
      <button aria-label="Search" className={user ? "mr-6" : ""}>
        <FontAwesomeIcon
          icon={faMagnifyingGlass}
          className="w-6 text-textColor cursor-pointer text-2xl"
        />
      </button>

      {user && <LoggedInIcons />}

      {isNavShown && (
        <div
          className="fixed w-screen h-screen top-0 -left-4 bg-black/30 transition-all ease-in-out duration-300"
          onClick={isNavHideHandler}
        ></div>
      )}

      <Link to="/yourCart" aria-label="Cart" className="flex items-center ml-6 text-textColor">
        <FontAwesomeIcon icon={faCartShopping} className="text-2xl" />
        <CartBadge />
      </Link>
      <button
        aria-label="Open menu"
        className="ml-4 flex items-center"
        onClick={isNavShowHandler}
      >
        <img
          src={burger}
          alt=""
          className="w-7 brightness-0 invert opacity-80 hover:opacity-100 duration-200 cursor-pointer"
        />
      </button>
      <Transition
        nodeRef={transitionRef}
        in={isNavShown}
        timeout={50}
        mountOnEnter
        unmountOnExit
      >
        {(state: string) => (
          <div
            className="sideBar h-screen absolute top-0 right-[-15px] w-80 p-5 bg-surface border-l-2 border-line flex flex-col ease-in-out transition-all duration-300"
            style={{
              right: state === "entered" ? 0 : -400,
            }}
          >
            <div className="top flex justify-between pb-9">
              <div className="user flex items-center min-w-0">
                <img src={profile} alt="" className="w-10 rounded-md mr-2 shrink-0" />
                <span className="truncate">{user ? user.email : "Guest"}</span>
              </div>
              <button aria-label="Close menu" onClick={isNavHideHandler}>
                <FontAwesomeIcon
                  icon={faXmark}
                  size="xs"
                  className="cursor-pointer text-unactiveText hover:text-textColor text-2xl font-light"
                />
              </button>
            </div>
            <div className="side-main">
              <ul>
                <li>
                  <Link
                    to="/"
                    className=" p-4 text-unactiveText font-semibold hover:bg-btHovered rounded-md hover:text-accent w-full flex text-sm"
                    onClick={() => {
                      isNavHideHandler();
                      scrollToTop();
                    }}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products"
                    className=" p-4 text-unactiveText font-semibold hover:bg-btHovered rounded-md hover:text-accent w-full flex text-sm"
                    onClick={() => {
                      isNavHideHandler();
                      scrollToTop();
                    }}
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link
                    to="/yourCart"
                    className=" p-4 text-unactiveText font-semibold hover:bg-btHovered rounded-md hover:text-accent w-full flex text-sm"
                    onClick={() => {
                      isNavHideHandler();
                      scrollToTop();
                    }}
                  >
                    Your Cart
                    <CartBadge />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/history"
                    className=" p-4 text-unactiveText font-semibold hover:bg-btHovered rounded-md hover:text-accent w-full flex text-sm"
                    onClick={() => {
                      isNavHideHandler();
                      scrollToTop();
                    }}
                  >
                    History
                  </Link>
                </li>
                <li>
                  <Link
                    to="/wishlist"
                    className=" p-4 text-unactiveText font-semibold hover:bg-btHovered rounded-md hover:text-accent w-full flex text-sm"
                    onClick={() => {
                      isNavHideHandler();
                      scrollToTop();
                    }}
                  >
                    Favourites
                  </Link>
                </li>
              </ul>
            </div>
            <div className="sideFooter mt-auto">
              {user ? (
                <button
                  type="button"
                  onClick={signOut}
                  className="border border-line hover:border-accent text-ink font-semibold text-xs w-full rounded-xl py-3 mb-4 duration-200"
                >
                  Sign out
                </button>
              ) : (
                <>
                  <Button
                    className="border border-line hover:border-accent text-ink font-semibold text-xs w-full rounded-xl py-3 mb-4"
                    to="auth/login"
                    onClick={() => {
                      isNavHideHandler();
                      scrollToTop();
                    }}
                  >
                    Login
                  </Button>
                  <Button
                    to="auth/register"
                    className="bg-accent hover:bg-accentHover text-onAccent font-semibold text-xs w-full rounded-xl py-3 mb-4 shadow-md"
                    onClick={() => {
                      isNavHideHandler();
                      scrollToTop();
                    }}
                  >
                    Signup
                  </Button>
                </>
              )}
              <p className="my-4 text-xs text-center text-muted">
                <span>Copyright © 2023</span>
              </p>
            </div>
          </div>
        )}
      </Transition>
    </div>
  );
};

export default SideNav;
