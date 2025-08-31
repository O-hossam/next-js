import Link from "next/link";
import Image from "next/image";

export default function Products() {
  return (

<>
      <section className="section">
  <div className="grid">
    <div className="card">
      <img src="./image/box-1.png" alt="box" className="card__img" />
      <div className="card-body">
      <div className="card__body">
        <h3 className="card__title">Microsoft Edge </h3>
        <p className="card__desc">
          الجيل التالي من الألعاب. أهدافك. الأصدقاء والعائلة. Windows 11
        </p>
      </div>
       <div className="card__actions">
          <a href="#" className="btn btn--primary">معرفةالمزيد</a>
        </div>
        </div>
    </div>
    <div className="card">
      <img src="./image/box-2.png" alt="box" className="card__img" />
      <div className="card-body">
      <div className="card__body">
        <h3 className="card__title">Microsoft Edge </h3>
        <p className="card__desc">أداء على مستوى عالمي مع خصوصية وإنتاجية وقيمة أكبر الاستعراض.
        </p>
      </div>
      <div className="card__actions">
          <a href="#" className="btn btn--primary">معرفة المزيد</a>
        </div>
        </div>
    </div>
    <div className="card">
      <img src="./image/box-3.png" alt="box" className="card__img" />
      <div className="card-body">
      <div className="card__body">
        <h3 className="card__title">Microsoft OneDrive</h3>
        <p className="card__desc">احفظ ملفاتك وصورك على OneDrive وتمتع بالوصول إليها من أي جهاز،   .
        </p>  
      </div>
       <div className="card__actions">
          <a href="#" className="btn btn--primary">معرفة المزيد</a>
        </div>
        </div>
    </div>
    <div className="card">
      <img src="./image/box-4.png" alt="box"  className="card__img" />
      <div className="card-body">
      <div className="card__body">
        <h3 className="card__title">Outlook لنظامي iOS وAndroid</h3>
        <p className="card__desc">اتصل. نظّم. أنجز المهام.  تم إنشاؤه لأجل عصر العمل المختلط </p>
      </div>
      <div className="card__actions">
          <a href="#" className="btn btn--primary">معرفة المزيد</a>
        </div>
        </div>
    </div>
  </div>
</section>
      </>
  ) 
}