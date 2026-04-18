import React, { useState } from "react";
import LoadingPage from "./components/LoadingPage";
import InvitePage from "./components/InvitePage";
import ConfirmPage from "./components/ConfirmPage";
import LocationPage from "./components/LocationPage";



export default function App() {
  const [page, setPage] = useState("loading");




  return (
    <>
  

      {page === "loading" && (
        <LoadingPage next={() => setPage("invite")} />
      )}

      {page === "invite" && (
        <InvitePage
          onYes={() => {
    
            setPage("confirm");
          }}
        />
      )}

      {page === "confirm" && (
        <ConfirmPage next={() => setPage("location")} />
      )}

      {page === "location" && <LocationPage />}
    </>
  );
}