import type { StaticImageData } from "next/image";
import apartment1 from "@/assets/photos/rooms/apartment-1.jpg";
import apartment2 from "@/assets/photos/rooms/apartment-2.jpg";
import apartment3 from "@/assets/photos/rooms/apartment-3.jpg";
import apartment4 from "@/assets/photos/rooms/apartment-4.jpg";
import apartment5 from "@/assets/photos/rooms/apartment-5.jpg";
import apartment6 from "@/assets/photos/rooms/apartment-6.jpg";
import apartment7 from "@/assets/photos/rooms/apartment-7.jpg";
import family1 from "@/assets/photos/rooms/family-1.jpg";
import family2 from "@/assets/photos/rooms/family-2.jpg";
import family3 from "@/assets/photos/rooms/family-3.jpg";
import family4 from "@/assets/photos/rooms/family-4.jpg";
import family5 from "@/assets/photos/rooms/family-5.jpg";
import family6 from "@/assets/photos/rooms/family-6.jpg";
import suiteBalcony1 from "@/assets/photos/rooms/suite-balcony-1.jpg";
import suiteBalcony2 from "@/assets/photos/rooms/suite-balcony-2.jpg";
import suiteBalcony3 from "@/assets/photos/rooms/suite-balcony-3.jpg";
import suiteBalcony4 from "@/assets/photos/rooms/suite-balcony-4.jpg";
import suiteBalcony5 from "@/assets/photos/rooms/suite-balcony-5.jpg";
import suiteBalcony6 from "@/assets/photos/rooms/suite-balcony-6.jpg";
import suite1 from "@/assets/photos/rooms/suite-1.jpg";
import suite2 from "@/assets/photos/rooms/suite-2.jpg";
import suite3 from "@/assets/photos/rooms/suite-3.jpg";
import suite4 from "@/assets/photos/rooms/suite-4.jpg";
import suite5 from "@/assets/photos/rooms/suite-5.jpg";
import suite6 from "@/assets/photos/rooms/suite-6.jpg";
import juniorSuite1 from "@/assets/photos/rooms/junior-suite-1.jpg";
import juniorSuite2 from "@/assets/photos/rooms/junior-suite-2.jpg";
import juniorSuite3 from "@/assets/photos/rooms/junior-suite-3.jpg";
import juniorSuite4 from "@/assets/photos/rooms/junior-suite-4.jpg";
import juniorSuite5 from "@/assets/photos/rooms/junior-suite-5.jpg";
import juniorSuite6 from "@/assets/photos/rooms/junior-suite-6.jpg";
import single21 from "@/assets/photos/rooms/single-2-1.jpg";
import single22 from "@/assets/photos/rooms/single-2-2.jpg";
import single23 from "@/assets/photos/rooms/single-2-3.jpg";
import single24 from "@/assets/photos/rooms/single-2-4.jpg";
import single11 from "@/assets/photos/rooms/single-1-1.jpg";
import single12 from "@/assets/photos/rooms/single-1-2.jpg";
import single13 from "@/assets/photos/rooms/single-1-3.jpg";
import single14 from "@/assets/photos/rooms/single-1-4.jpg";
import superior11 from "@/assets/photos/rooms/superior-1-1.jpg";
import superior12 from "@/assets/photos/rooms/superior-1-2.jpg";
import superior13 from "@/assets/photos/rooms/superior-1-3.jpg";
import superior14 from "@/assets/photos/rooms/superior-1-4.jpg";
import superior15 from "@/assets/photos/rooms/superior-1-5.jpg";
import superior21 from "@/assets/photos/rooms/superior-2-1.jpg";
import superior22 from "@/assets/photos/rooms/superior-2-2.jpg";
import superior23 from "@/assets/photos/rooms/superior-2-3.jpg";
import superior24 from "@/assets/photos/rooms/superior-2-4.jpg";
import superior25 from "@/assets/photos/rooms/superior-2-5.jpg";
import standardClassic1 from "@/assets/photos/rooms/standard-classic-1.jpg";
import standardClassic2 from "@/assets/photos/rooms/standard-classic-2.jpg";
import standardClassic3 from "@/assets/photos/rooms/standard-classic-3.jpg";
import standardClassic4 from "@/assets/photos/rooms/standard-classic-4.jpg";
import standardRenovated1 from "@/assets/photos/rooms/standard-renovated-1.jpg";
import standardRenovated2 from "@/assets/photos/rooms/standard-renovated-2.jpg";
import standardRenovated3 from "@/assets/photos/rooms/standard-renovated-3.jpg";
import standardRenovated4 from "@/assets/photos/rooms/standard-renovated-4.jpg";
import standardRenovated5 from "@/assets/photos/rooms/standard-renovated-5.jpg";
import standardRenovated6 from "@/assets/photos/rooms/standard-renovated-6.jpg";
import standardAttic1 from "@/assets/photos/rooms/standard-attic-1.jpg";
import standardAttic2 from "@/assets/photos/rooms/standard-attic-2.jpg";
import standardAttic3 from "@/assets/photos/rooms/standard-attic-3.jpg";
import standardAttic4 from "@/assets/photos/rooms/standard-attic-4.jpg";
import standardAttic5 from "@/assets/photos/rooms/standard-attic-5.jpg";
import standard21 from "@/assets/photos/rooms/standard-2-1.jpg";
import standard22 from "@/assets/photos/rooms/standard-2-2.jpg";
import standard23 from "@/assets/photos/rooms/standard-2-3.jpg";
import standard24 from "@/assets/photos/rooms/standard-2-4.jpg";
import standard25 from "@/assets/photos/rooms/standard-2-5.jpg";

/** Real room photos from the client, the first one of each category is its cover. */
export const roomPhotos = {
  "apartment": [apartment1, apartment2, apartment3, apartment4, apartment5, apartment6, apartment7],
  "family": [family1, family2, family3, family4, family5, family6],
  "suite-balcony": [suiteBalcony1, suiteBalcony2, suiteBalcony3, suiteBalcony4, suiteBalcony5, suiteBalcony6],
  "suite": [suite1, suite2, suite3, suite4, suite5, suite6],
  "junior-suite": [juniorSuite1, juniorSuite2, juniorSuite3, juniorSuite4, juniorSuite5, juniorSuite6],
  "single-2": [single21, single22, single23, single24],
  "single-1": [single11, single12, single13, single14],
  "superior-1": [superior11, superior12, superior13, superior14, superior15],
  "superior-2": [superior21, superior22, superior23, superior24, superior25],
  "standard-classic": [standardClassic1, standardClassic2, standardClassic3, standardClassic4],
  "standard-renovated": [standardRenovated1, standardRenovated2, standardRenovated3, standardRenovated4, standardRenovated5, standardRenovated6],
  "standard-attic": [standardAttic1, standardAttic2, standardAttic3, standardAttic4, standardAttic5],
  "standard-2": [standard21, standard22, standard23, standard24, standard25],
} satisfies Record<string, StaticImageData[]>;
