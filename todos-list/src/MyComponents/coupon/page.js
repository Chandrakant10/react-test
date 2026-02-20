// "use client";

import React, { useState, useRef, useEffect } from "react";
// import { DataTable } from "primereact/datatable";
// import { Column } from "primereact/column";
// import { useDispatch } from "react-redux";
// import { OverlayPanel } from "primereact/overlaypanel";
// import Link from "next/link";
// import { Dialog } from "primereact/dialog";
// import { getMainServicesById } from "@/redux/slice/pawnaservices/servicesDataSlice";
// import { useSelector } from "react-redux";
// import deleteServiceDetails from "@/functions/addservices/deleteservices";
// import { toast } from "react-toastify";
// import ViewImagePopup from "@/components/ViewImage/ViewImagePopup"; // Import the image popup
// import { ProgressSpinner } from "primereact/progressspinner";
// import AddNewCouponPopup from "@/components/CouponMaster/AddCoupon";


    console.log("Akshata here"  )
function couponData(){
  

    //
    

    
    return (

        <>
    </>

);
}

export default couponData;


    // function CouponServices() {
    //   const [servicesShow, setServicesShow] = useState(false);
    //   const [id, setId] = useState("");
    //   const [selectedImages, setSelectedImages] = useState([]); // Add this line

    //   const [serviceId, setServiceId] = useState(null);
    //   const { getServicesData, serviceLoader, servicesRejected } = useSelector(
    //     (state) => state.serviceData
    //   );
    //    // Initialize the OverlayPanel reference
    //   const dispatch = useDispatch();
          

      //const couponData= {[]}
      // Pagination state
   
      

    //   // Image Popup State
    //   const [imageUrl, setImageUrl] = useState(null);
    //   const [viewImageVisible, setViewImageVisible] = useState(false);

    //   const showImagePopup = (images, serviceId) => {
    //     console.log("Raw Images:", images);

    //     const BASE_URL = "https://pawnaapi.onrender.com/";

    //     const formattedImages = Array.isArray(images)
    //       ? images.map((imgPath, index) => ({
    //           id: index, // Assign unique ID if not available
    //           url: BASE_URL + imgPath,
    //           serviceId, // ✅ Add serviceId here
    //         }))
    //       : images
    //       ? [{ id: 0, url: BASE_URL + images, serviceId }] // ✅ Add serviceId
    //       : [];

    //     console.log("Selected Images in Popup:", formattedImages);
    //     setSelectedImages(formattedImages);
    //     setViewImageVisible(true);
    //   };

    //   const hideImagePopup = () => {
    //     setViewImageVisible(false); // Hide the image popup
    //     setSelectedImages([]); // ✅ Clear the selected images instead of imageUrl
    //   };

    //   const handleDeleteImage = async (imageUrl, imageId, serviceId) => {
    //     try {
    //       console.log("Deleting Image:", { imageUrl, imageId, serviceId }); // ✅ Debugging log

    //       await deleteImageDetails(imageUrl, imageId, serviceId, dispatch, toast); // ✅ Pass serviceId

    //       setSelectedImages((prevImages) =>
    //         prevImages.filter((img) => img.url !== imageUrl)
    //       );

    //       toast.success("Image Deleted Successfully");

    //       if (selectedImages.length === 1) {
    //         setViewImageVisible(false);
    //       }
    //     } catch (error) {
    //       toast.error("Failed to Delete Image. Please Try Again.");
    //       console.error("Error Deleting Image:", error);
    //     }
    //   };



    //   useEffect(() => {
    //     dispatch(getAllServices());
    //     dispatch(getExtraServices());
    //     dispatch(getAllIncludedServices());
    //     dispatch(getInventory());
    //   }, []);

    //   const actionTemplate = (applicant) => {
    //     return (
    //       <div className="flex gap-2 flex-wrap items-center text-xs">
    //         <div className="grid grid-cols-2 w-full items-center">
    //           {/* Rank on the Left */}
    //           <p>{applicant.rank}</p>

    //           {/* Three-dot menu aligned to the right */}
    //           <div className="flex justify-end">
    //             <i
    //               className="pi pi-ellipsis-v text-[#565D6D] text-[14px] xl:text-[0.94vw] pl-4 cursor-pointer"
    //               title="Select setting"
    //               onClick={(e) => {
    //                 op.current.toggle(e);
    //                 setId(applicant?._id);
    //                 const serviceId = applicant._id;
    //                 console.log(serviceId, "-----c-------");
    //                 dispatch(getMainServicesById({ serviceId }));
    //                 dispatch(getAllNonServiceById({ serviceId }));
    //                 dispatch(getInventory({ serviceId }));
    //               }}
    //             ></i>
    //           </div>

    //           {/* Overlay Panel for Options */}
    //           <OverlayPanel ref={op} className="op">
    //             <div className="text-[#565D6D] text-[14px] xl:text-[0.972vw] font-normal">
    //               <button
    //                 className="flex gap-2 items-center xl:px-[1.111vw] px-[10px] xl:py-[0.556vw] py-[6px]"
    //                 onClick={() => {
    //                   console.log("Clicked Image URL:", applicant._id); 
    //                   showImagePopup(applicant.image || [], applicant._id); 
    //                 }}
    //               >
    //                 <i className="pi pi-eye"></i>
    //                 View Gallary
    //               </button>

    //               <Link
    //                 href={`/manageInventory?serviceId=${id}`}
    //                 className="flex gap-2 items-center xl:px-[1.111vw] px-[10px] xl:py-[0.556vw] py-[6px]"
    //               >
    //                 <i className="pi pi-warehouse"></i>
    //                 Manage Inventory
    //               </Link>

    //               <Link
    //                 href={`/manageavailableservice?serviceId=${id}`}
    //                 className="flex gap-2 items-center xl:px-[1.111vw] px-[10px] xl:py-[0.556vw] py-[6px]"
    //               >
    //                 <i className="pi pi-warehouse"></i>
    //                 Manage Available Service
    //               </Link>

    //               <button
    //                 className="flex gap-2 items-center xl:px-[1.111vw] px-[10px] xl:py-[0.556vw] py-[6px]"
    //                 onClick={() => {
    //                   setServicesShow(true);
    //                 }}
    //               >
    //                 <i className="pi pi-pencil"></i>
    //                 Edit Main Services
    //               </button>

    //               <button
    //                 className="flex gap-2 items-center xl:px-[1.111vw] px-[10px] xl:py-[0.556vw] py-[6px]"
    //                 onClick={() => deleteServiceDetails(id, dispatch, toast)}
    //               >
    //                 <i className="pi pi-trash"></i>
    //                 Delete Main Services
    //               </button>
    //             </div>
    //           </OverlayPanel>
    //         </div>
    //       </div>
    //     );
    //   };

    //    const filteredServices = getServicesData?.data?.filter((service) =>
    //      service.name.toLowerCase().includes(searchQuery.toLowerCase())
    //    );

//
          
         
//         </div>

//         {serviceLoader ? (
//           <div className="flex justify-center items-center h-40">
//             <ProgressSpinner />
//           </div>
//         ) : (
//           <div className="mb-10 xl:mb-[1.778vw] text-xs ">

                            /* 

              <Column
                field="couponCode"
                header="Coupon Code"
                style={{
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                  width: "auto",
                }}
              ></Column>

              <Column
                field="couponType"
                header="Coupon Type"
                style={{
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                  width: "auto",
                }}
              ></Column>

              <Column
                field="couponValue"
                header="Coupon Value"
                body={(rowData) =>
                  rowData.propertyType
                    ?.map((service) => service.title)
                    .join(", ")
                }
              ></Column>

              <Column
                field="couponLimit"
                header="Coupon Limit"
                body={(rowData) => rowData.stayOptions}
                style={{
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                  overflowWrap: "break-word",
                  padding: "8px",
                  width: "auto",
                }}
              ></Column>

              <Column
                field="minpurchasevalue"
                header="Min Purchase Value"
                style={{
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                  width: "auto",
                }}
              ></Column>    

              <Column
                field="maxdiscount"
                header="Max Discount"
                style={{
                  whiteSpace: "normal",
                  wordWrap: "break-word",
                  width: "auto",
                }}
              ></Column>

             
            </DataTable> */
                        

//             <div className="otp-popup profilepopup">
//               <Dialog
//                 visible={servicesShow}
//                 onHide={() => setServicesShow(false)}
//                 draggable={false}
//                 resizable={false}
//                 className="xl:w-[47.917vw] w-[97%] otp-popup  rounded-lg profilepopup"
//               >
//                 <AddNewCouponPopup
//                   setServicesShow={setServicesShow}
//                   id={id}
//                   getServicesData={getServicesData}
//                 />
//               </Dialog>
//             </div>
//           </div>
//         )}
//       </div >

//       {/* View Image Popup */}
//       <ViewImagePopup
//         selectedImages={selectedImages}
//         viewImageVisible={viewImageVisible}
//         hideImagePopup={hideImagePopup}
//         id={id}
//         handleDeleteImage={handleDeleteImage}
//       />
//     </>


