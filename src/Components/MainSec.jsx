import { useRef, useState } from "react";
import "./MainSec.scss";
const MainSec = () => {
  const [searchText, setSearchText] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 2000]); // min & max
  const products = [
    {
      id: 1,
      img: "/images/Datacable.jpg",
      description:
        "This is the most useful and relaiable cable that`s cost very low but very suitable for fast transfer",
      name: "Data Cable",
      cost: "300$",
    },
    {
      id: 2,
      img: "/images/Keyboard.jpg",
      description:
        "This is the most useful and relaiable Keyboard that`s cost very low but very suitable for hard work",
      name: "Keyboard",
      cost: "100$",
    },
    {
      id: 3,
      img: "/images/Keyboard2.jpg",
      description:
        "This is the most useful and relaiable Keyboard that`s cost very low but very suitable for hard work",
      name: "Keyboard",
      cost: "150$",
    },
    {
      id: 4,
      img: "/images/McBook.jpg",
      description:
        "This is the most useful and relaiable laptop that`s cost very low but very suitable for heavy work",
      name: "McBook",
      cost: "500$",
    },
    {
      id: 5,
      img: "/images/mouse.jpg",
      description:
        "This is the most useful and relaiable Mouse that`s cost very low but very suitable for heavy work",
      name: "Mouse-Pc",
      cost: "80$",
    },
    {
      id: 6,
      img: "/images/mouse1.jpg",
      description:
        "This is the most useful and relaiable Mouse that`s cost very low but very suitable for heavy work",
      name: "Mouse-Pc",
      cost: "90$",
    },
    {
      id: 7,
      img: "/images/PC.jpg",
      description:
        "This is the most useful and relaiable PC that`s cost very low but very suitable for heavy work",
      name: "Transparent-PC",
      cost: "2000$",
    },
    {
      id: 8,
      img: "/images/Usb.jpg",
      description:
        "This is the most useful and relaiable USB that`s cost very low but very suitable for heavy storage",
      name: "USB",
      cost: "120$",
    },
    {
      id: 9,
      img: "https://picsum.photos/seed/keyboard1/300/300",
      name: "Keyboard",
      description: "High-quality keyboard",
      cost: "70$",
    },
    {
      id: 10,
      img: "https://picsum.photos/seed/mouse1/300/300",
      name: "Mouse",
      description: "Ergonomic mouse",
      cost: "40$",
    },
    {
      id: 11,
      img: "https://picsum.photos/seed/pc1/300/300",
      name: "Gaming PC",
      description: "High-performance desktop PC",
      cost: "1800$",
    },
    {
      id: 12,
      img: "https://picsum.photos/seed/laptop1/300/300",
      name: "Laptop",
      description: "Portable laptop for work and play",
      cost: "1200$",
    },
    {
      id: 13,
      img: "https://picsum.photos/seed/motherboard1/300/300",
      name: "Motherboard",
      description: "Modern motherboard",
      cost: "150$",
    },
    {
      id: 14,
      img: "https://picsum.photos/seed/ram1/300/300",
      name: "RAM",
      description: "DDR4 RAM for multitasking",
      cost: "80$",
    },
    {
      id: 15,
      img: "https://picsum.photos/seed/graphics1/300/300",
      name: "Graphics Card",
      description: "GPU for gaming and design",
      cost: "600$",
    },
    {
      id: 16,
      img: "https://picsum.photos/seed/pccase1/300/300",
      name: "PC Case",
      description: "PC Case for your build",
      cost: "120$",
    },
    {
      id: 17,
      img: "https://picsum.photos/seed/ssd1/300/300",
      name: "SSD Drive",
      description: "Fast storage SSD",
      cost: "90$",
    },
    {
      id: 18,
      img: "https://picsum.photos/seed/fan1/300/300",
      name: "Cooling Fan",
      description: "High-performance cooling fan",
      cost: "40$",
    },
    {
      id: 19,
      img: "https://picsum.photos/seed/mechkeyboard/300/300",
      name: "Mechanical Keyboard",
      description: "RGB mechanical keyboard",
      cost: "85$",
    },
    {
      id: 20,
      img: "https://picsum.photos/seed/wirelessmouse/300/300",
      name: "Wireless Mouse",
      description: "Wireless ergonomic mouse",
      cost: "35$",
    },
    {
      id: 21,
      img: "https://picsum.photos/seed/monitor1/300/300",
      name: "Monitor",
      description: "High-resolution monitor",
      cost: "200$",
    },
    {
      id: 22,
      img: "https://picsum.photos/seed/usb1/300/300",
      name: "USB Flash Drive",
      description: "Portable USB storage",
      cost: "25$",
    },
    {
      id: 23,
      img: "https://picsum.photos/seed/hdd1/300/300",
      name: "External Hard Disk",
      description: "1TB storage",
      cost: "70$",
    },
    {
      id: 24,
      img: "https://picsum.photos/seed/headset1/300/300",
      name: "Gaming Headset",
      description: "Headset for gaming",
      cost: "70$",
    },
    {
      id: 25,
      img: "https://picsum.photos/seed/backlitkeyboard/300/300",
      name: "Backlit Keyboard",
      description: "Keyboard with LED backlight",
      cost: "80$",
    },
    {
      id: 26,
      img: "https://picsum.photos/seed/ledmouse/300/300",
      name: "LED Mouse",
      description: "Mouse with LED lights",
      cost: "50$",
    },
    {
      id: 27,
      img: "https://picsum.photos/seed/desktopsetup/300/300",
      name: "Desktop Setup",
      description: "Complete desktop setup",
      cost: "1200$",
    },
    {
      id: 28,
      img: "https://picsum.photos/seed/macbook1/300/300",
      name: "MacBook",
      description: "Apple MacBook laptop",
      cost: "1500$",
    },
    {
      id: 29,
      img: "https://picsum.photos/seed/usbkeyboard/300/300",
      name: "USB Keyboard",
      description: "Wired USB keyboard",
      cost: "30$",
    },
    {
      id: 30,
      img: "https://picsum.photos/seed/pccomponents/300/300",
      name: "PC Components",
      description: "Various PC hardware components",
      cost: "1000$",
    },
    {
      id: 31,
      img: "https://picsum.photos/seed/laptop2/300/300",
      name: "Ultrabook Laptop",
      description: "Slim and portable laptop",
      cost: "950$",
    },
    {
      id: 32,
      img: "https://picsum.photos/seed/mechkeyboard2/300/300",
      name: "Mechanical Keyboard Pro",
      description: "RGB mechanical keyboard with macros",
      cost: "90$",
    },
    {
      id: 33,
      img: "https://picsum.photos/seed/wirelessmouse2/300/300",
      name: "Wireless Gaming Mouse",
      description: "High-precision wireless mouse",
      cost: "50$",
    },
    {
      id: 34,
      img: "https://picsum.photos/seed/pcgaming2/300/300",
      name: "High-End Gaming PC",
      description: "Custom built gaming desktop",
      cost: "2500$",
    },
    {
      id: 35,
      img: "https://picsum.photos/seed/monitor2/300/300",
      name: "Curved Gaming Monitor",
      description: "Ultra-wide curved monitor for gaming",
      cost: "300$",
    },
    {
      id: 36,
      img: "https://picsum.photos/seed/ssd2/300/300",
      name: "NVMe SSD",
      description: "Fast NVMe storage",
      cost: "120$",
    },
    {
      id: 37,
      img: "https://picsum.photos/seed/ram2/300/300",
      name: "Gaming RAM",
      description: "16GB DDR4 RGB RAM",
      cost: "95$",
    },
    {
      id: 38,
      img: "https://picsum.photos/seed/motherboard2/300/300",
      name: "Gaming Motherboard",
      description: "High-end motherboard for gaming PC",
      cost: "200$",
    },
    {
      id: 39,
      img: "https://picsum.photos/seed/graphics2/300/300",
      name: "High-End GPU",
      description: "Powerful graphics card for gaming",
      cost: "800$",
    },
    {
      id: 40,
      img: "https://picsum.photos/seed/cooling2/300/300",
      name: "Liquid Cooling System",
      description: "Advanced cooling for CPU/GPU",
      cost: "150$",
    },
    {
      id: 41,
      img: "https://picsum.photos/seed/headset2/300/300",
      name: "Gaming Headset Pro",
      description: "Surround sound headset",
      cost: "85$",
    },
    {
      id: 42,
      img: "https://picsum.photos/seed/mousepad2/300/300",
      name: "Gaming Mousepad",
      description: "Large RGB mousepad",
      cost: "25$",
    },
    {
      id: 43,
      img: "https://picsum.photos/seed/usb2/300/300",
      name: "High-Speed USB Drive",
      description: "USB 3.0 flash drive",
      cost: "30$",
    },
    {
      id: 44,
      img: "https://picsum.photos/seed/externalhdd2/300/300",
      name: "External HDD",
      description: "2TB external storage",
      cost: "90$",
    },
    {
      id: 45,
      img: "https://picsum.photos/seed/pccase2/300/300",
      name: "PC Case RGB",
      description: "Case with RGB lighting",
      cost: "130$",
    },
    {
      id: 46,
      img: "https://picsum.photos/seed/laptopgaming2/300/300",
      name: "Gaming Laptop Pro",
      description: "Laptop optimized for high-end gaming",
      cost: "1600$",
    },
    {
      id: 47,
      img: "https://picsum.photos/seed/keyboard3/300/300",
      name: "Compact Keyboard",
      description: "Portable mechanical keyboard",
      cost: "60$",
    },
    {
      id: 48,
      img: "https://picsum.photos/seed/mouse3/300/300",
      name: "Ergonomic Mouse",
      description: "Comfortable mouse for long hours",
      cost: "45$",
    },
    {
      id: 49,
      img: "https://picsum.photos/seed/monitor3/300/300",
      name: "4K Monitor",
      description: "Ultra HD monitor for gaming/design",
      cost: "400$",
    },
    {
      id: 50,
      img: "https://picsum.photos/seed/ssd3/300/300",
      name: "SATA SSD",
      description: "Reliable SATA SSD for storage",
      cost: "80$",
    },
    {
      id: 51,
      img: "https://picsum.photos/seed/ram3/300/300",
      name: "DDR5 RAM",
      description: "Next-gen RAM for fast performance",
      cost: "120$",
    },
    {
      id: 52,
      img: "https://picsum.photos/seed/motherboard3/300/300",
      name: "Pro Motherboard",
      description: "For overclocking and gaming",
      cost: "250$",
    },
    {
      id: 53,
      img: "https://picsum.photos/seed/graphics3/300/300",
      name: "RTX Graphics Card",
      description: "High-end GPU for 4K gaming",
      cost: "1000$",
    },
    {
      id: 54,
      img: "https://picsum.photos/seed/fan3/300/300",
      name: "High-Speed Fan",
      description: "For cooling high-performance PC",
      cost: "50$",
    },
    {
      id: 55,
      img: "https://picsum.photos/seed/headset3/300/300",
      name: "Pro Headset",
      description: "Professional gaming headset",
      cost: "90$",
    },
    {
      id: 56,
      img: "https://picsum.photos/seed/mousepad3/300/300",
      name: "Extended Mousepad",
      description: "Large surface for gaming",
      cost: "35$",
    },
    {
      id: 57,
      img: "https://picsum.photos/seed/usb3/300/300",
      name: "USB-C Drive",
      description: "High-speed USB-C flash drive",
      cost: "40$",
    },
    {
      id: 58,
      img: "https://picsum.photos/seed/externalhdd3/300/300",
      name: "External SSD",
      description: "Fast external SSD",
      cost: "120$",
    },
    {
      id: 59,
      img: "https://picsum.photos/seed/pccase3/300/300",
      name: "Gaming Tower Case",
      description: "Spacious PC case with fans",
      cost: "150$",
    },
    {
      id: 60,
      img: "https://picsum.photos/seed/macbook2/300/300",
      name: "MacBook Pro",
      description: "Apple MacBook Pro laptop",
      cost: "2000$",
    },
  ];
  const productsFiltered = products.filter((item) => {
    const cost = parseInt(item.cost);

    const matchName = item.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchPrice = cost >= priceRange[0] && cost <= priceRange[1];

    return matchName && matchPrice;
  });
  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    setPriceRange([priceRange[0], value]);
  };

  return (
    <>
      <div className="mainsec">
        <div className="mainsec-heading">
          <h1 className="text-4xl">Welcome to Our e-Commerce Store</h1>
        </div>
        <div className="search-Bar-main">
          <input
            className="search-Bar"
            type="text"
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search Here"
          />
          <label>Max Price: {priceRange[1]}</label>
          <input
            type="range"
            min="0"
            max="2000"
            value={priceRange[1]}
            onChange={handlePriceChange}
          />
        </div>
        <div className="mainsec-content">
          {productsFiltered.map((item) => (
            <div
              className="flex flex-col items-center gap-2 w-64"
              key={item.id}
            >
              <img className="w-59 h-52" src={item.img} alt={item.name} />
              <span className="font-bold text-[1.3rem]">{item.name}</span>
              <p className="text-center font-bold text-[0.9rem]">
                {item.description}
              </p>
              <span className="font-bold text-[1.3rem]">{item.cost}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
export default MainSec;
