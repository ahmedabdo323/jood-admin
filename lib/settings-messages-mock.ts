export interface SettingsMessageRow {
  id: string;
  name: string;
  status: "active" | "inactive";
}

export function buildSettingsMessages(): SettingsMessageRow[] {
  return [
    { id: "1", name: "إشعار الموافقة على التحويل البنكي", status: "active" },
    { id: "2", name: "تنبيه: حملة متبرع جديدة", status: "active" },
    { id: "3", name: "قبول حملة المتبرع", status: "active" },
    { id: "4", name: "استلام طلب حملة المتبرع", status: "active" },
    { id: "5", name: "رسالة تذكير بالتبرع غير المكتمل", status: "active" },
    {
      id: "6",
      name: "فشل عملية الاستقطاع بسبب رفض العملية من البنك",
      status: "active",
    },
    {
      id: "7",
      name: "فشل دفع الاستقطاع بسبب انتهاء صلاحية البطاقة",
      status: "active",
    },
    { id: "8", name: "فشل دفع الاستقطاع بسبب الرصيد", status: "active" },
    { id: "9", name: "استقطاع ناجح", status: "active" },
    { id: "10", name: "رد على شكوى", status: "active" },
    { id: "11", name: "تنبيه إضافة تعليق جديد", status: "active" },
    { id: "12", name: "تنبيه إضافة تقييم جديد", status: "active" },
    { id: "13", name: "تأكيد استلام التبرع", status: "active" },
    { id: "14", name: "تذكير بوجود منتجات في السلة", status: "active" },
    { id: "15", name: "تأكيد إنشاء حملة جديدة", status: "active" },
    { id: "16", name: "تأكيد اكتمال المشروع", status: "active" },
    { id: "17", name: "رسالة نجاح الربط مع الخدمة", status: "active" },
    { id: "18", name: "رسالة فشل الربط مع الخدمة", status: "inactive" },
    { id: "19", name: "تنبيه تفعيل وضع الصيانة", status: "active" },
    { id: "20", name: "تنبيه إيقاف وضع الصيانة", status: "active" },
    { id: "21", name: "تأكيد تحديث إعدادات SEO", status: "active" },
    { id: "22", name: "رسالة نجاح تحديث طرق الدفع", status: "active" },
  ];
}
