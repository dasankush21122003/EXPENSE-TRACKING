// App.js or App.tsx
import React from 'react';
import styled from "styled-components";
import Orb from './Components/Orb/Orb';
import { MainLayout } from './styles/Layouts';
import bg from './img/bg.png'; // ✅ Make sure this file exists
import Navigation from './Components/Navigation/Navigation'
import  { useState } from 'react';
import Dashboard from './Components/Dashboard/Dashboard';
import Expenses from './Components/Expenses/Expenses';
import Incomes from './Components/Income/Income';
import { useGlobalContext,GlobalProvide } from './context/globalContext';



function App() {
    const [active, setActive] = useState(1);
    const global=useGlobalContext()
    console.log(global);
    const displayData = ()=>{
        switch(active){
            case 1:
                return <Dashboard/>
            case 2:
                return <Dashboard/>
            case 3:
                return <Incomes/>
            case 4:
                return <Expenses />
            default:
                return <Dashboard />
        }
    }
  return (
    <AppStyled $bg={bg}>
      <Orb />
      <MainLayout>
      <Navigation active={active} setActive={setActive} />
      <main>
         {displayData()}
      </main>
      </MainLayout>
    </AppStyled>
  );
}

// 👇 Use $bg instead of bg to avoid passing it to DOM
const AppStyled = styled.div`
  height: 100vh;
  background-image: url(${props => `url(${props.$bg})`});
  background-size: cover;
  background-position: center;
  position: relative;
  main{
   flex:1;
   background: rgba(252, 246, 249, 0.78);More actions
    border: 3px solid #FFFFFF;
    backdrop-filter: blur(4.5px);
    border-radius: 32px;
    overflow-x: hidden;
    &::-webkit-scrollbar{
      width: 0;
    }

  }
`;

export default App;



// function App() {
//     return (
//       <div style={{ padding: "2rem", fontSize: "2rem", color: "blue" }}>
//         ✅ Hello from App.js
//       </div>
//     );
//   }
  
//   export default App;
  


