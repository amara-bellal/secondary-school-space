import Image from "next/image";
import style from "./_style/style.module.css"
import { getPayloadData } from "@/lib/functions/jwt_token";
import { countNumberUsersWithRole } from "@/db/user_account/user";
import { UserRole } from "@/lib/types/user";





export default async function Home() {
  

  const [payload , numStudents , numTeachers] = await Promise.all([ getPayloadData() , countNumberUsersWithRole(UserRole.STUDENT) , countNumberUsersWithRole(UserRole.TEACHER)] )
  
  
  return(
    <div className="w-full flex flex-col items-center ">

      <div className={`w-full min-h-[50vw] flex flex-col p-12 gap-2 items-center ${style.homeImage}`} >

          <img
            src={"/images/logo/home_logo.png"}
            alt="siteweb logo"
            className="max-w-1/2 w-[20%] rounded-lg"
          />

          <p className={`block backdrop-blur-xs rounded-lg  p-2    relative text-white text-shadow-black top-[10%] text-shadow-2xs  text-[2.5rem] ${style.welcome}`}>
           مرحبا بك {payload?.firstNameArabic} في فضاء الثانوية
          </p>

          

      </div>

      <div className="flex flex-col gap-2 items-start py-16 px-10">
        <h2 className="text-[2rem] font-extrabold" >
          المقدمة
        </h2>
        <p className="block text-[1.1rem] text-justify px-5 py-2 font-extralight rounded-lg bg-linear-to-r text-white from-green-700 to-green-900">
          مرحبا بك في فضاء الثانوية أين يمكنك اكتشاف تحركات الثانوية يوميا على حسب حاجتك سواء كنت طالبا، أستاذا
           أو عميلا في الإدارة ، بطريقة سهلة وبسيطة ترفع عنك عناء البحث ، كما يتيح لغير المنتسبين للثانوية إمكانية الوصول إلى أخبار
            وأحداث التي تطرأ داخليا ، بالإضافة إلى سماح الطلاب الثانويين الذين يدرسون بتلك المؤسسة أو لا إلى الوصول إلى الدروس والملخصات
             والاحتياجات الدراسية التي يبعثها الأساتذة ، مع تمكين الأساتذة من التواصل مع تلاميذهم للحاجة والدعم وطرح
              الأسئلة دون عناء اللقاء الحضوري ، اكتشف الموقع أكثر واستمتع بمزاياه.
        </p>
      </div>

      <div className="flex md:flex-row flex-col  w-full justify-between gap-8  py-5 px-10">

        <div className="grow center text-[2rem] h-60 text-green-800 font-bold bg-none rounded-xl  border-dashed border-green-600 border-4 bg-[#0505] ">
          عدد التلاميذ : {numStudents}
        </div>

        <div className="grow center text-[2rem] h-60 text-green-800 font-bold bg-none rounded-xl border-dashed border-green-600 border-4 bg-[#0505]">
          عدد الأساتذة : {numTeachers}
        </div>


      </div>
      
    </div>
  );


}
