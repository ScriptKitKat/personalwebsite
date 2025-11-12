import React from "react"
import { Html } from "@react-three/drei"
import "./TutorialHighlight.scss"

export default function TutorialHighlight({ children }) {
  return (
    <Html>
      <div className="highlight-circle" />
      {children}
    </Html>
  )
}
