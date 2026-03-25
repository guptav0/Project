import Header from "./components/Header"
import MainContents from "./components/MainContent"
import Sidebar from "./components/Sidebar"


function App(){
  const menuItems = ["Home", "About", "Contact", "Blog", "Careers"]
  return( <div>
    <Header 
    title="Dashboard Student"
    subtitle="This is the first Reeact progrma"
    />
    <Sidebar menuItems={menuItems}/>
     <MainContents/>
  </div>
  )
}
export default App