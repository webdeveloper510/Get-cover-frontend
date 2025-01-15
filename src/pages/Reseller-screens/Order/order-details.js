import React, { useEffect, useState } from "react";
import Headbar from "../../../common/headBar";
import { Link, useNavigate, useParams } from "react-router-dom";
import Grid from "../../../common/grid";
import Button from "../../../common/button";

// Media Import
import Csv from "../../../assets/images/icons/csvWhite.svg";
import contract from "../../../assets/images/order/Contracts.svg";
import contractActive from "../../../assets/images/order/ContractsActive.svg";
import orderSummary from "../../../assets/images/order/orderSummary.svg";
import orderActive from "../../../assets/images/order/orderSummaryActive.svg";
import BackImage from "../../../assets/images/icons/backArrow.svg";
import Coverage from "../../../assets/images/order/Coverage.svg";
import CoverageType from "../../../assets/images/order/CoverageType.svg";
import Purchase from "../../../assets/images/order/Purchase.svg";
import DealerList from "../../../assets/images/icons/dealerList.svg";
import Name from "../../../assets/images/order/Name.svg";
import { cityData } from "../../../stateCityJson";
import Contracts from "./OrderDetails/contracts";
import OrderSummary from "./OrderDetails/orderSummary";
import { RotateLoader } from "react-spinners";
import PdfGenerator from "../../pdfViewer";
import PdfMake from "../../pdfMakeOrder";
import SingleView from "../../../common/singleView";
import InActiveButton from "../../../common/inActiveButton";

function ResellerOrderDetails() {
  const [loading, setLoading] = useState(false);
  const getInitialActiveTab = () => {
    const storedTab = localStorage.getItem("orderMenu");
    return storedTab ? storedTab : "Order Summary";
  };
  const id = useParams();
  const [activeTab, setActiveTab] = useState(getInitialActiveTab()); // Set the initial active tab
  const state = cityData;

  useEffect(() => {
    setLoading(true);
    localStorage.setItem("orderMenu", activeTab);
    setLoading(false);
  }, [activeTab]);

  const tabs = [
    {
      id: "Order Summary",
      label: "Order Summary",
      icons: orderSummary,
      Activeicons: orderActive,
      content: <OrderSummary />,
    },
    {
      id: "Contracts",
      label: "Contracts",
      icons: contract,
      Activeicons: contractActive,
      content: <Contracts />,
    },
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
  };

  const InactiveTabButton = ({ tab, onClick }) => (
    <InActiveButton
      className="flex self-center mr-2 w-[95%] !px-2 !py-1 rounded-xl border-[1px] border-Light-Grey "
      onClick={onClick}
    >
      <div
        style={{
          maskImage: `url(${tab.icons})`,
          WebkitMaskImage: `url(${tab.icons})`,
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
          maskSize: "contain",
          WebkitMaskSize: "contain",
        }}
        className="self-center pr-1 py-1 h-4 w-4"
      />
      <span
        style={{
          borderLeftWidth: "1px",
          paddingLeft: "7px",
        }}
        className="ml-1 py-1 text-sm font-Regular"
      >
        {tab.label}
      </span>
    </InActiveButton>
  );

  // ActiveTabButton Component
  const ActiveTabButton = ({ tab, onClick }) => (
    <Button
      className="flex self-center mr-2 w-[95%] !px-2 !py-1 rounded-xl border-[1px] border-Light-Grey"
      onClick={onClick}
    >
      <div
        style={{
          maskImage: `url(${tab.Activeicons})`,
          WebkitMaskImage: `url(${tab.Activeicons})`,
          backgroundColor: buttonTextColor,
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
          maskSize: "contain",
          WebkitMaskSize: "contain",
        }}
        className="self-center pr-1 py-1 h-4 w-4"
      />
      <span
        style={{
          borderColor: buttonTextColor,
          borderLeftWidth: "1px",
          paddingLeft: "7px",
          color: buttonTextColor,
        }}
        className="ml-1 py-1 text-sm font-Regular"
      >
        {tab.label}
      </span>
    </Button>
  );
  return (
    <>
      {loading && (
        <div className=" fixed z-[999999] bg-[#333333c7] backdrop-blur-xl  h-screen w-full flex py-5">
          <div className="self-center mx-auto">
            <RotateLoader color="#fff" />
          </div>
        </div>
      )}
      <div className="py-8 px-3 relative ">
        <Headbar />
        <div className="flex">
          <Link
            to={"/reseller/orderList"}
            className="h-[60px] w-[60px] flex border-[1px] bg-white border-Light-Grey rounded-[25px]"
          >
            <img
              src={BackImage}
              className="m-auto my-auto self-center bg-white"
              alt="BackImage"
            />
          </Link>
          <div className="pl-3">
            <p className="font-bold text-[36px] leading-9 mb-[3px]">
              Order Details
            </p>
            <ul className="flex self-center">
              <li className="text-sm  font-Regular">
                <Link to={"/"}>Home / </Link>
              </li>
              <li className="text-sm  font-Regular pl-2">
                <Link to={"/reseller/orderList"}>Order List / </Link>
              </li>
              <li className="text-sm  font-semibold ml-1 pt-[1px]">
                {activeTab}
              </li>
            </ul>
          </div>
        </div>

        <Grid className="!grid-cols-4">
          <div className="col-span-1">
            <SingleView className="  mt-5 p-5 rounded-[20px]">
              <Grid>
                <div className="col-span-9">
                  <p className="text-sm  font-Regular">
                    Order ID
                  </p>
                  <p className="text-xl font-semibold">315174</p>
                </div>
                <div className="col-span-3 text-end">
                  {/* <Button
                    className="border !border-Bright-Grey !text-sm !font-Regular"
                  >
                    Edit
                  </Button> */}
                </div>
              </Grid>
              <div className="flex my-4">
                <img
                  src={Purchase}
                  className="mr-3 bg-Onyx rounded-[14px] my-auto"
                  alt="Purchase"
                />
                <div>
                  <p className="text-sm text-neutral-grey font-Regular mt-2">
                    Dealer Purchase Order
                  </p>
                  <p className="text-base text-white font-semibold leading-5">
                    12345678900987
                  </p>
                </div>
              </div>
              <div className="flex my-4">
                <img
                  src={Coverage}
                  className="mr-3 bg-Onyx rounded-[14px] my-auto"
                  alt="Coverage"
                />
                <div>
                  <p className="text-sm text-neutral-grey font-Regular mt-2">
                    Service Coverage
                  </p>
                  <p className="text-base text-white font-semibold leading-5">
                    Parts
                  </p>
                </div>
              </div>
              <div className="flex my-4">
                <img
                  src={CoverageType}
                  className="mr-3 bg-Onyx rounded-[14px] my-auto"
                  alt="CoverageType"
                />
                <div>
                  <p className="text-sm text-neutral-grey font-Regular mt-2">
                    Coverage Type
                  </p>
                  <p className="text-base text-white font-semibold leading-5">
                    Breakdown (BD)
                  </p>
                </div>
              </div>
              <div className="flex w-full my-4">
                <p className="text-[10px] mr-3 text-neutral-grey font-Regular">
                  Other Details
                </p>
                <hr className="self-center border-[#999999] w-[70%]" />
              </div>
              {/* <div className="flex mb-4">
                <div className="relative">
                  <img
                    src={Name}
                    className="mr-3 bg-Onyx rounded-[14px]"
                    alt="Name"
                  />
                  <Link to={`/dealerDetails/vscjhc`}>
                    {" "}
                    <img
                      src={DealerList}
                      className="mr-3 bg-Onyx cursor-pointer rounded-[14px] absolute top-3 -right-2"
                      alt="DealerList"
                    />{" "}
                  </Link>
                </div>
                <div>
                  <p className="text-sm text-neutral-grey font-Regular">
                    Dealer Name
                  </p>
                  <p className="text-base text-white font-semibold ">
                  Edward Wilson
                  </p>
                </div>
              </div> */}
              {/* <div className="flex mb-4">
                <div className="relative">
                  <img
                    src={Name}
                    className="mr-3 bg-Onyx rounded-[14px]"
                    alt="Name"
                  />
                  {/* <Link to={`/resellerDetails/65ba33dc5c701216d9b76220`}>
                    {" "}
                    <img
                      src={DealerList}
                      className="mr-3 bg-Onyx cursor-pointer rounded-[14px] absolute top-3 -right-2"
                      alt="DealerList"
                    />{" "}
                  </Link> 
                </div>
                <div>
                  <p className="text-sm text-neutral-grey font-Regular">
                    Reseller Name
                  </p>
                  <p className="text-base text-white font-semibold ">
                    Edward Wilson
                  </p>
                </div>
              </div> */}
              <div className="flex mb-4">
                <div className="relative">
                  <img
                    src={Name}
                    className="mr-3 bg-Onyx rounded-[14px]"
                    alt="Name"
                  />
                  <Link to={`/customerDetails/fgfgh`}>
                    {" "}
                    <img
                      src={DealerList}
                      className="mr-3 bg-Onyx cursor-pointer rounded-[14px] absolute top-3 -right-2"
                      alt="DealerList"
                    />{" "}
                  </Link>
                </div>
                <div>
                  <p className="text-sm text-neutral-grey font-Regular">
                    Customer Name
                  </p>
                  <p className="text-base text-white font-semibold ">
                    Ankush Grover
                  </p>
                </div>
              </div>
              <div className="flex mb-4">
                <div className="relative">
                  <img
                    src={Name}
                    className="mr-3 bg-Onyx rounded-[14px]"
                    alt="Name"
                  />
                  <Link to={`/servicerDetails/sgdfg`}>
                    {" "}
                    <img
                      src={DealerList}
                      className="mr-3 bg-Onyx cursor-pointer rounded-[14px] absolute top-3 -right-2"
                      alt="DealerList"
                    />{" "}
                  </Link>
                </div>
                <div>
                  <p className="text-sm text-neutral-grey font-Regular">
                    Servicer Name
                  </p>
                  <p className="text-base text-white font-semibold ">
                    Jameson Wills
                  </p>
                </div>
              </div>
              <Grid className="!py-5">
                <div className="col-span-5">
                  <Button className=" !text-sm border flex">
                    <img src={Csv} className="mr-3 self-center" alt="Csv" />{" "}
                    <span className="self-center">
                      {" "}
                      <PdfGenerator />
                    </span>
                  </Button>
                </div>
                <div className="col-span-7">
                  <Button className=" !text-sm border flex">
                    <img src={Csv} className="mr-3 self-center" alt="Csv" />{" "}
                    <span className="self-center">
                      {" "}
                      <PdfMake />
                    </span>
                  </Button>
                </div>
              </Grid>
            </SingleView>
          </div>
          <div className="col-span-3">
            <Grid className="">
              <div className="col-span-4">
                <div className="bg-white rounded-[30px] p-3 border-[1px] border-Light-Grey">
                  <Grid className="!grid-cols-2 !gap-1">
                    {tabs.map((tab) =>
                      activeTab === tab.id ? (
                        <ActiveTabButton key={tab.id} tab={tab} onClick={() => handleTabClick(tab.id)} />
                      ) : (
                        <InactiveTabButton key={tab.id} tab={tab} onClick={() => handleTabClick(tab.id)} />
                      )
                    )}
                  </Grid>
                </div>
              </div>
            </Grid>

            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={`${activeTab !== tab.id ? "hidden" : ""}`}
              >
                {tab.content}
              </div>
            ))}
          </div>
        </Grid>
      </div>
    </>
  );
}

export default ResellerOrderDetails;
