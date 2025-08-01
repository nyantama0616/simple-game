import { chakra } from "@chakra-ui/react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

type MainLayoutProps = {
  children: React.ReactNode
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <>
      <Header />
      <chakra.main minH="100vh">
        {children}
      </chakra.main>
      <Footer />
    </>
  )
}
