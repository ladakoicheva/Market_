const complaints = [
  {
    text: "Товар не соответствует описанию",
    userID: 1,
    id : 1,
    productID: 1,
    status: "NEW"
  },
  {
    text: "Получен повреждённый товар",
    userID: 2,
    id : 2, 
    productID: 3,
    status: "IN_PROGRESS"
  },
  {
    text: "Продавец не отправил заказ",
    userID: 3,
    id : 3,
    productID: 2,
    status: "DONE"
  }
];

const messagesForClients = [
  {
    message: "Ваша жалоба принята и передана администрации",
    complaintID: 1, //
    userID: 1, //aйди клиент
    date: Date.now(),
    isAdmin: true
  },
  {
    message: "Спасибо, буду ждать решения",
    complaintID: 1,
    userID: 1,
    date: Date.now(),
    isAdmin: false
  },
  {
    message: "Мы начали рассмотрение вашей жалобы",
    complaintID: 2,
    userID: 1,
    date: Date.now(),
    isAdmin: true
  }
];

const messagesForSellers = [
  {
    message: "Поступила жалоба на ваш товар",
    complaintID: 1,
    userID: 2,
    date: Date.now(),
    isAdmin: true
  },
  {
    message: "Товар был отправлен в надлежащем состоянии",
    complaintID: 1,
    userID: 2,
    date: Date.now(),
    isAdmin: false
  },
  {
    message: "Пожалуйста, предоставьте объяснение ситуации",
    complaintID: 2,
    userID: 2,
    date: Date.now(),
    isAdmin: true
  }
];

const messagesForAdmins = [
  {
    message: "Новая жалоба ожидает рассмотрения",
    complaintID: 1,
    userID: 1,
    date: Date.now()
  },
  {
    message: "Необходимо проверить действия продавца",
    complaintID: 2,
    userID: 2,
    date: Date.now()
  },
  {
    message: "Жалоба успешно закрыта",
    complaintID: 3,
    userID: 1,
    date: Date.now()
  }
];