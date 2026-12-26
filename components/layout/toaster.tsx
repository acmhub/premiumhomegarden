"use client";

import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

export default function Toaster() {
	return (
		<ToastContainer
			position="bottom-right"
			autoClose={5000}
			theme="light"
			toastClassName="!rounded-none !font-sans !text-[17px] !text-ink"
			limit={5}
			newestOnTop
			hideProgressBar
			pauseOnFocusLoss
			closeOnClick
			draggable
			pauseOnHover
		/>
	);
}
