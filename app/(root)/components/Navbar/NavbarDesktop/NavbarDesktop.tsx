import Link from "next/link"
import { links } from "../Navbar.data"
import { Button } from "@/components/ui/button"

export const NavbarDesktop = () => {
  return (
    <div className="hidden md:flex items-center gap-4">
      {links.map((link) => (
        <Button key={link.name} asChild variant={"ghost"}>
          <Link href={link.href}>{link.name}</Link>
        </Button>
      ))}
    </div>
  )
}
