import dynamic from "next/dynamic";
import MenuList from "./MenuList";
import { menuItems } from "./menu-data";
import Image from "next/image";

const CalorieTable = dynamic(() => import("./CalorieTable"), {
  loading: () => <p>Loading calorie table...</p>,
});

export default function HomePage() {
  return (
    <main>
      <Image src="/images/hero.jpg" alt="A table set for a campus lunch" width={1200} height={600} priority />
      <h1>Campus Cafe Menu</h1>
      <MenuList items={menuItems} loading={false} />
      <CalorieTable />
    </main>
  );
}
