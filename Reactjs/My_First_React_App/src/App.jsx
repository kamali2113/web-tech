import { useState } from 'react'
import ImageTask from './ListandKeys/ImageTask'
import InlineEvent from './EvenHandling/InlineEvent'
import InlineEventFunction from './EvenHandling/InlineEventFunction'
import ExternalEventHandler from './EvenHandling/ExternalEventHandler'
import EventWithParameter from './EvenHandling/EventWithParameter'
import PreventDefault from './EvenHandling/PreventDefault'
import IfElseRendering from './ConditionalREndering/IfElseRendering'
import TernaryOperator from './ConditionalREndering/TernaryOperator'
import ThemeSwitcher from './ConditionalREndering/ThemeSwitcher'
import ShortCircuitOperator from './ConditionalREndering/ShortCircuitOperator'
import Form1 from './FormHandling/Form1'
import Form2 from './FormHandling/Form2'
import Form3 from './FormHandling/Form3'
import CheckboxInput from './FormHandling/CheckboxInput'
import StudentForm from './FormHandling/StudentForm'
import ToggleAndNotify from './Uncontrolled/ToggleAndNotify'
import ContextProvider from './ContextAPI/ContextProvider'
import User1 from './ContextAPI/User1'
import ThemeProvider from './ContextAPI/ThemeProvider'
import Home from './ContextAPI/Pages/Home'
import FetchApi from './UseEffectHook/FetchApi'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <ImageTask/> */}
      {/* <InlineEvent/> */}
      {/* <InlineEventFunction/> */}
      {/* <ExternalEventHandler/> */}
      {/* <EventWithParameter/> */}
      {/* <PreventDefault/> */}
      {/* <IfElseRendering/> */}
      {/* <TernaryOperator/> */}
      {/* <ThemeSwitcher/> */}
      {/* <ShortCircuitOperator/> */}
      {/* <Form1/> */}
      {/* <Form2/> */}
      {/* <Form3/> */}
      {/* <CheckboxInput/> */}
      {/* <StudentForm/> */}
      {/* <ToggleAndNotify/> */}
      {/* <ContextProvider/> */}
      {/* <ThemeProvider/> */}
      <FetchApi/>
      
      
    </>
  )
}

export default App
