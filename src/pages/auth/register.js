import React, { useEffect } from "react";

// Media Imports
import ImageRegister from "../../assets/images/authImages/userType.png";
import ImageRegister1 from "../../assets/images/pageRegister.png";
import RegisterButton from "../../assets/images/register-Button.png";
import Back from "../../assets/images/back.png";
import Grid from "../../common/grid";
import Button from "../../common/button";
import { Link } from "react-router-dom";
import Layout from "../../utils/layout";

function Register() {
  // useEffect(() => {
  //   document.title = "Get Cover | Register";
  // }, []);

  return (
    <Layout>
      <div className="bg-hero-pattern bg-no-repeat bg-cover h-full min-h-screen p-4">
        <div className="bg-hero-pattern1 bg-no-repeat bg-cover pt-1 rounded-[50px] mb-[70px]">
          <Link
            to={"/"}
            className="absolute bg-grayf9 top-0 rounded-full p-[19px] left-0"
          >
            <img src={Back} className="w-[40px] h-[40px]" loading="lazy" alt=" Back Image" />{" "}
          </Link>

          <img
            src={ImageRegister}
            loading="lazy"
            className="mx-auto 2xl:w-full xl:w-[65%] w-full "
            alt="Register Image"
          />
          <div className="text-center">
            <p className="text-2xl mb-0 mt-3 font-bold text-white">
              Choose your <span className="text-[#8D66CC]"> User type </span>{" "}
            </p>
            <p className="text-white text-base font-medium mb-4">
              Below are the options you can choose from based <br /> on your{" "}
              <b> account type </b>.
            </p>

            <Grid className="s:grid-cols-3 md:grid-cols-12 xl:grid-cols-12">
              <div className="col-span-3"></div>
              <div className="col-span-3 s:my-5 s:z-10">
                <div className="group drop-shadow-xl transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-105  duration-300 hover:bg-white bg-[#F0F0F0] py-6 mb-[-40px] rounded-[30px] relative">
                  <p className="text-neutral-grey text-lg font-medium">
                    Register as
                  </p>
                  <p className="text-light-black font-semibold text-2xl mb-3">
                    Dealer
                  </p>
                  <div className="group-hover:block hidden">
                    <Button className="!bg-[#dfdfdf] !px-2 rounded-[36px] left-1/2 transforms absolute">
                      <Link to={"/registerDealer"}>
                        {" "}
                        <img src={RegisterButton} loading="lazy" className="w-[70px]" alt="Button Image" />{" "}
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
              <div className="col-span-3 s:my-5">
                <div className="group drop-shadow-xl hover:bg-white bg-[#F0F0F0] py-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-105 duration-300 mb-[-40px] rounded-[30px] relative">
                  <p className="text-neutral-grey text-lg font-medium">
                    Register as
                  </p>
                  <p className="text-light-black font-semibold text-2xl mb-3">
                    Servicer
                  </p>
                  <div className="group-hover:block hidden">
                    <Button className="!bg-[#dfdfdf] !px-2 rounded-[36px] left-1/2 transforms absolute">
                      <Link to={"/registerProvider"}>
                        <img src={RegisterButton} loading="lazy" className="w-[70px]" alt="Button Image" />{" "}
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
              <div className="col-span-3"></div>
            </Grid>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Register;
