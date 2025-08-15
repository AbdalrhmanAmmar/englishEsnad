import { INavData } from '@coreui/angular-pro';
import { Roles } from '../../../core/interfaces/iauth';

export const navItems: INavData[] = [
  {
    name: 'الصفحة الرئيسية',
    url: '/home',
    iconComponent: { name: 'cilHome' },
  },
  {
    attributes: {
      Roles: [Roles.MedRep, Roles.MedSup, Roles.SalesRep, Roles.SalesSup, Roles.Admin],
    },
    name: 'لوحات التحكم',
    url: '/dashboards',
    iconComponent: { name: 'cilChartLine' },
    children: [
      {
        name: 'لوحة تحكم العيادات',
        url: '/dashboards/clinics',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.MedRep, Roles.MedSup, Roles.Admin],
        },
      },
        {
        name: 'لوحة تحكم الصيدليات',
        url: '/dashboards/pharmacies',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.SalesRep, Roles.SalesSup, Roles.Admin],
        },
      },
    ],
  },
  {
    attributes: {
      Roles: [Roles.MedRep, Roles.MedSup, Roles.SalesRep, Roles.SalesSup,Roles.Admin],
    },
    name: 'التقارير',
    url: '/reports',
    iconComponent: { name: 'cilChartPie' },
    children: [
      {
        name: 'تقرير العيادات',
        url: '/reports/clinics',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.MedRep, Roles.MedSup, Roles.Admin],
        },
      },
      {
        name: 'تقرير الصيدليات',
        url: '/reports/pharmacies',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.SalesRep, Roles.SalesSup, Roles.Admin],
        },
      },
    ],
  },
  {
    attributes: {
      Roles: [Roles.MedRep, Roles.MedSup, Roles.SalesRep, Roles.SalesSup],
    },
    name: 'الزيارات ',
    url: '/visits',
    iconComponent: { name: 'cilLocationPin' },
    children: [
      {
        name: 'تسجيل زيارة عيادة',
        url: '/visits/clinics/add',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.MedRep, Roles.MedSup,],
        },
      },
        {
        name: 'تسجيل زيارة صيدلية',
        url: '/visits/pharmacies/add',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.SalesRep, Roles.SalesSup],
        },
      },
    ],
  },
   {
    attributes: {
      Roles: [Roles.MedRep, Roles.MedSup],
    },
    name: 'الطلبات',
    url: '/requests',
    iconComponent: { name: 'cilPlus' },
    children: [
      {
        name: 'طلب عينات',
        url: '/requests/samples/add',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.MedRep, Roles.MedSup],
        },
      },
         {
        name: 'طلب نشاط تسويقي',
        url: '/requests/sales/add',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.MedRep, Roles.MedSup],
        },
      },
      {
        name: 'ادارة الطلبات',
        url: '/requests/manage',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.MedRep, Roles.MedSup],
        },
      },
    ],
  },
   {
    attributes: {
      Roles: [Roles.OrdersOfficer, Roles.FinancialOfficer],
    },
    name: 'التحصيلات',
    url: '/collections',
    iconComponent: { name: 'cilHandshake' },
    children: [
      {
        name: 'تحصيل مالي',
        url: '/collections/payments/add',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.FinancialOfficer],
        },
      },
         {
        name: 'تحصيل طلب',
        url: '/collections/orders/add',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.OrdersOfficer],
        },
      },
    ],
  },
    {
    attributes: {
      Roles: [Roles.MedSup],
    },
    name: 'التقييمات',
    url: '/rates',
    iconComponent: { name: 'cilStar' },
    children: [
      {
        name: 'تقييم مندوب الزيارات',
        url: '/rates/visits-rep/add',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.MedSup],
        },
      },
    ],
  },
   {
    attributes: {
      Roles: [Roles.Admin],
    },
    name: 'الادارة العامة',
    url: '/general-management',
    iconComponent: { name: 'cilAppsSettings' },
    children: [
      {
        name: 'ادارة ايام العمل',
        url: '/general-management/work-days',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.Admin],
        },
      },
      {
        name: 'ادارة المستندات',
        url: '/general-management/sheets',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.Admin],
        },
      },
      {
        name: 'ادارة الطلبيات المفقودة',
        url: '/general-management/lost-orders',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.Admin],
        },
      },
    ],
  },
  {
    attributes: {
      Roles: [Roles.Admin],
    },
    name: 'ادارة المستخدميين',
    url: '/user-management',
    iconComponent: { name: 'cilPeople' },
    children: [
      {
        name: 'اضافة مستخدم',
        url: '/user-management/add',
        icon: 'nav-icon-bullet',
        attributes: {
          Roles: [Roles.Admin],
        },
      },
    ],
  },
];
