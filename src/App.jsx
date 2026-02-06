import React from "react";
import Tabs from "./components/ui/Tabs";
import Tags from "./components/ui/Tags";
import QrCodes from "./components/QrCodes";
import Progres from "./components/Progres";
import Sipiner from "./components/Sipiner";
import EmtyStates from "./components/EmtyStates";
import Alerts from "./components/Alerts";
import Carousels from "./components/Carousels";
import Dravers from "./components/Dravers";

export default function App() {
  return (
    <div>
      <Dravers />
      <Carousels />
      <Tabs />
      <Tags />
      <QrCodes />
      <Progres />
      <Sipiner />
      <EmtyStates />
      <Alerts />
    </div>
  );
}
