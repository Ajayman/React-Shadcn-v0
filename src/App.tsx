// import { Button } from "@/components/ui/button"
import { ThemeProvider } from "@/components/theme-provider"
import DashboardPage from "./components/dashboardPage";
// import { ModeToggle } from "@/components/mode-toggle";
function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      {/* <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">Hello Shadcn</h1>
      <h2>Evening Session</h2>
      <h3>Good Afternoon</h3>
      <h4>Completed Redux</h4>
      <Button>Submit</Button>
      <ModeToggle /> */}
      <DashboardPage
    </ThemeProvider>

  )
}

export default App;