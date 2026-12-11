window.QUESTIONS_S1 = [
  {
    "id": 1,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "employee"
    ],
    "title": "Skalyar Subquery Taqqoslash #1",
    "titleEn": "Scalar Subquery Salary Benchmark (#1)",
    "titleRu": "Скалярный подзапрос по зарплате #1",
    "hint": "Ichki so'rovda `AVG(salary)` ni `job_title = 'CABIN CREW'` uchun toping, tashqi `WHERE` da esa `salary > (...)` yozing.",
    "hintEn": "Compute `AVG(salary)` for `'CABIN CREW'` in the inner scalar subquery, then compare `salary > (...)` in outer `WHERE`.",
    "hintRu": "Вычислите `AVG(salary)` для `'CABIN CREW'` во внутреннем подзапросе, затем сравните в `WHERE`.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE salary > (SELECT AVG(salary) FROM employee WHERE job_title = 'CABIN CREW') ORDER BY salary DESC, emp_id ASC",
    "taskUz": "`employee` jadvalidan maoshi barcha `'CABIN CREW'` xodimlarining o'rtacha maoshidan katta bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (41 qator kutilmoqda)",
    "taskEn": "From `employee`, display `emp_id`, `first_name`, `last_name`, `job_title`, `salary` for employees whose salary is greater than the average salary of all `'CABIN CREW'` employees. Sort by `salary` DESC, `emp_id` ASC.\n\n📋 **Source Table(s):** `employee` (41 rows expected)",
    "taskRu": "Из `employee` выведите `emp_id`, `first_name`, `last_name`, `job_title`, `salary` сотрудников, чья зарплата больше средней зарплаты всех `'CABIN CREW'`. Отсортируйте по `salary` DESC, `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 41)",
    "task": "`employee` jadvalidan maoshi barcha `'CABIN CREW'` xodimlarining o'rtacha maoshidan katta bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (41 qator kutilmoqda)"
  },
  {
    "id": 2,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "employee"
    ],
    "title": "Skalyar Subquery Taqqoslash #2",
    "titleEn": "Scalar Subquery Salary Benchmark (#2)",
    "titleRu": "Скалярный подзапрос по зарплате #2",
    "hint": "Ichki so'rovda `AVG(salary)` ni `job_title = 'ENGINEER'` uchun toping, tashqi `WHERE` da esa `salary < (...)` yozing.",
    "hintEn": "Compute `AVG(salary)` for `'ENGINEER'` in the inner scalar subquery, then compare `salary < (...)` in outer `WHERE`.",
    "hintRu": "Вычислите `AVG(salary)` для `'ENGINEER'` во внутреннем подзапросе, затем сравните в `WHERE`.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE salary < (SELECT AVG(salary) FROM employee WHERE job_title = 'ENGINEER') ORDER BY salary DESC, emp_id ASC",
    "taskUz": "`employee` jadvalidan maoshi barcha `'ENGINEER'` xodimlarining o'rtacha maoshidan kichik bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (20 qator kutilmoqda)",
    "taskEn": "From `employee`, display `emp_id`, `first_name`, `last_name`, `job_title`, `salary` for employees whose salary is less than the average salary of all `'ENGINEER'` employees. Sort by `salary` DESC, `emp_id` ASC.\n\n📋 **Source Table(s):** `employee` (20 rows expected)",
    "taskRu": "Из `employee` выведите `emp_id`, `first_name`, `last_name`, `job_title`, `salary` сотрудников, чья зарплата меньше средней зарплаты всех `'ENGINEER'`. Отсортируйте по `salary` DESC, `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 20)",
    "task": "`employee` jadvalidan maoshi barcha `'ENGINEER'` xodimlarining o'rtacha maoshidan kichik bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (20 qator kutilmoqda)"
  },
  {
    "id": 3,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "employee"
    ],
    "title": "Skalyar Subquery Taqqoslash #3",
    "titleEn": "Scalar Subquery Salary Benchmark (#3)",
    "titleRu": "Скалярный подзапрос по зарплате #3",
    "hint": "Ichki so'rovda `AVG(salary)` ni `job_title = 'CAPTAIN'` uchun toping, tashqi `WHERE` da esa `salary > (...)` yozing.",
    "hintEn": "Compute `AVG(salary)` for `'CAPTAIN'` in the inner scalar subquery, then compare `salary > (...)` in outer `WHERE`.",
    "hintRu": "Вычислите `AVG(salary)` для `'CAPTAIN'` во внутреннем подзапросе, затем сравните в `WHERE`.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE salary > (SELECT AVG(salary) FROM employee WHERE job_title = 'CAPTAIN') ORDER BY salary DESC, emp_id ASC",
    "taskUz": "`employee` jadvalidan maoshi barcha `'CAPTAIN'` xodimlarining o'rtacha maoshidan katta bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (9 qator kutilmoqda)",
    "taskEn": "From `employee`, display `emp_id`, `first_name`, `last_name`, `job_title`, `salary` for employees whose salary is greater than the average salary of all `'CAPTAIN'` employees. Sort by `salary` DESC, `emp_id` ASC.\n\n📋 **Source Table(s):** `employee` (9 rows expected)",
    "taskRu": "Из `employee` выведите `emp_id`, `first_name`, `last_name`, `job_title`, `salary` сотрудников, чья зарплата больше средней зарплаты всех `'CAPTAIN'`. Отсортируйте по `salary` DESC, `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 9)",
    "task": "`employee` jadvalidan maoshi barcha `'CAPTAIN'` xodimlarining o'rtacha maoshidan katta bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (9 qator kutilmoqda)"
  },
  {
    "id": 4,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "employee"
    ],
    "title": "Skalyar Subquery Taqqoslash #4",
    "titleEn": "Scalar Subquery Salary Benchmark (#4)",
    "titleRu": "Скалярный подзапрос по зарплате #4",
    "hint": "Ichki so'rovda `AVG(salary)` ni `job_title = 'FIRST OFFICER'` uchun toping, tashqi `WHERE` da esa `salary < (...)` yozing.",
    "hintEn": "Compute `AVG(salary)` for `'FIRST OFFICER'` in the inner scalar subquery, then compare `salary < (...)` in outer `WHERE`.",
    "hintRu": "Вычислите `AVG(salary)` для `'FIRST OFFICER'` во внутреннем подзапросе, затем сравните в `WHERE`.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE salary < (SELECT AVG(salary) FROM employee WHERE job_title = 'FIRST OFFICER') ORDER BY salary DESC, emp_id ASC",
    "taskUz": "`employee` jadvalidan maoshi barcha `'FIRST OFFICER'` xodimlarining o'rtacha maoshidan kichik bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (19 qator kutilmoqda)",
    "taskEn": "From `employee`, display `emp_id`, `first_name`, `last_name`, `job_title`, `salary` for employees whose salary is less than the average salary of all `'FIRST OFFICER'` employees. Sort by `salary` DESC, `emp_id` ASC.\n\n📋 **Source Table(s):** `employee` (19 rows expected)",
    "taskRu": "Из `employee` выведите `emp_id`, `first_name`, `last_name`, `job_title`, `salary` сотрудников, чья зарплата меньше средней зарплаты всех `'FIRST OFFICER'`. Отсортируйте по `salary` DESC, `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 19)",
    "task": "`employee` jadvalidan maoshi barcha `'FIRST OFFICER'` xodimlarining o'rtacha maoshidan kichik bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (19 qator kutilmoqda)"
  },
  {
    "id": 5,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "employee"
    ],
    "title": "Skalyar Subquery Taqqoslash #5",
    "titleEn": "Scalar Subquery Salary Benchmark (#5)",
    "titleRu": "Скалярный подзапрос по зарплате #5",
    "hint": "Ichki so'rovda `AVG(salary)` ni `job_title = 'ANALYST'` uchun toping, tashqi `WHERE` da esa `salary > (...)` yozing.",
    "hintEn": "Compute `AVG(salary)` for `'ANALYST'` in the inner scalar subquery, then compare `salary > (...)` in outer `WHERE`.",
    "hintRu": "Вычислите `AVG(salary)` для `'ANALYST'` во внутреннем подзапросе, затем сравните в `WHERE`.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE salary > (SELECT AVG(salary) FROM employee WHERE job_title = 'ANALYST') ORDER BY salary DESC, emp_id ASC",
    "taskUz": "`employee` jadvalidan maoshi barcha `'ANALYST'` xodimlarining o'rtacha maoshidan katta bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (34 qator kutilmoqda)",
    "taskEn": "From `employee`, display `emp_id`, `first_name`, `last_name`, `job_title`, `salary` for employees whose salary is greater than the average salary of all `'ANALYST'` employees. Sort by `salary` DESC, `emp_id` ASC.\n\n📋 **Source Table(s):** `employee` (34 rows expected)",
    "taskRu": "Из `employee` выведите `emp_id`, `first_name`, `last_name`, `job_title`, `salary` сотрудников, чья зарплата больше средней зарплаты всех `'ANALYST'`. Отсортируйте по `salary` DESC, `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 34)",
    "task": "`employee` jadvalidan maoshi barcha `'ANALYST'` xodimlarining o'rtacha maoshidan katta bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (34 qator kutilmoqda)"
  },
  {
    "id": 6,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "employee"
    ],
    "title": "Skalyar Subquery Taqqoslash #6",
    "titleEn": "Scalar Subquery Salary Benchmark (#6)",
    "titleRu": "Скалярный подзапрос по зарплате #6",
    "hint": "Ichki so'rovda `AVG(salary)` ni `job_title = 'DISPATCHER'` uchun toping, tashqi `WHERE` da esa `salary < (...)` yozing.",
    "hintEn": "Compute `AVG(salary)` for `'DISPATCHER'` in the inner scalar subquery, then compare `salary < (...)` in outer `WHERE`.",
    "hintRu": "Вычислите `AVG(salary)` для `'DISPATCHER'` во внутреннем подзапросе, затем сравните в `WHERE`.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE salary < (SELECT AVG(salary) FROM employee WHERE job_title = 'DISPATCHER') ORDER BY salary DESC, emp_id ASC",
    "taskUz": "`employee` jadvalidan maoshi barcha `'DISPATCHER'` xodimlarining o'rtacha maoshidan kichik bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (10 qator kutilmoqda)",
    "taskEn": "From `employee`, display `emp_id`, `first_name`, `last_name`, `job_title`, `salary` for employees whose salary is less than the average salary of all `'DISPATCHER'` employees. Sort by `salary` DESC, `emp_id` ASC.\n\n📋 **Source Table(s):** `employee` (10 rows expected)",
    "taskRu": "Из `employee` выведите `emp_id`, `first_name`, `last_name`, `job_title`, `salary` сотрудников, чья зарплата меньше средней зарплаты всех `'DISPATCHER'`. Отсортируйте по `salary` DESC, `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 10)",
    "task": "`employee` jadvalidan maoshi barcha `'DISPATCHER'` xodimlarining o'rtacha maoshidan kichik bo'lgan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title`, `salary` ustunlarini chiqaring. Natijani `salary` (kamayish) va `emp_id` (o'sish) bo'yicha saralang.\n\n📋 **Manba Jadval(lar):** `employee` (10 qator kutilmoqda)"
  },
  {
    "id": 7,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "route"
    ],
    "title": "route Skalyar Tahlili #7",
    "titleEn": "route Scalar Threshold (#7)",
    "titleRu": "Скалярный порог (route) #7",
    "hint": "Avval `SELECT AVG(distance_km) FROM route WHERE is_international = true` qiymatini ichki so'rovda toping.",
    "hintEn": "Compute `AVG(distance_km)` inside the scalar subquery filtered by `is_international = true`.",
    "hintRu": "Вычислите `AVG(distance_km)` во внутреннем подзапросе с условием `is_international = true`.",
    "expectedSql": "SELECT route_id, origin_code, destination_code, distance_km FROM route WHERE distance_km > (SELECT AVG(distance_km) FROM route WHERE is_international = true) ORDER BY distance_km DESC, route_id ASC",
    "taskUz": "`route` jadvalidan `distance_km` qiymati barcha xalqaro yo'nalishlar (`is_international = true`) o'rtacha qiymatidan katta bo'lgan yozuvlarning `route_id, origin_code, destination_code, distance_km` ustunlarini chiqaring. Tartib: `distance_km DESC, route_id ASC`.\n\n📋 **Manba Jadval(lar):** `route` (50 qator kutilmoqda)",
    "taskEn": "From `route`, return `route_id, origin_code, destination_code, distance_km` where `distance_km` is greater than the average `distance_km` where `is_international = true`. Sort by `distance_km DESC, route_id ASC`.\n\n📋 **Source Table(s):** `route` (50 rows expected)",
    "taskRu": "Из `route` выведите `route_id, origin_code, destination_code, distance_km`, где `distance_km` больше среднего значения при `is_international = true`. Сортировка: `distance_km DESC, route_id ASC`.\n\n📋 **Исходные таблицы:** `route` (ожидается строк: 50)",
    "task": "`route` jadvalidan `distance_km` qiymati barcha xalqaro yo'nalishlar (`is_international = true`) o'rtacha qiymatidan katta bo'lgan yozuvlarning `route_id, origin_code, destination_code, distance_km` ustunlarini chiqaring. Tartib: `distance_km DESC, route_id ASC`.\n\n📋 **Manba Jadval(lar):** `route` (50 qator kutilmoqda)"
  },
  {
    "id": 8,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "route"
    ],
    "title": "route Skalyar Tahlili #8",
    "titleEn": "route Scalar Threshold (#8)",
    "titleRu": "Скалярный порог (route) #8",
    "hint": "Avval `SELECT AVG(base_fare) FROM route WHERE is_international = false` qiymatini ichki so'rovda toping.",
    "hintEn": "Compute `AVG(base_fare)` inside the scalar subquery filtered by `is_international = false`.",
    "hintRu": "Вычислите `AVG(base_fare)` во внутреннем подзапросе с условием `is_international = false`.",
    "expectedSql": "SELECT route_id, origin_code, destination_code, base_fare FROM route WHERE base_fare < (SELECT AVG(base_fare) FROM route WHERE is_international = false) ORDER BY base_fare ASC, route_id ASC",
    "taskUz": "`route` jadvalidan `base_fare` qiymati barcha ichki yo'nalishlar (`is_international = false`) o'rtacha qiymatidan kichik bo'lgan yozuvlarning `route_id, origin_code, destination_code, base_fare` ustunlarini chiqaring. Tartib: `base_fare ASC, route_id ASC`.\n\n📋 **Manba Jadval(lar):** `route` (5 qator kutilmoqda)",
    "taskEn": "From `route`, return `route_id, origin_code, destination_code, base_fare` where `base_fare` is less than the average `base_fare` where `is_international = false`. Sort by `base_fare ASC, route_id ASC`.\n\n📋 **Source Table(s):** `route` (5 rows expected)",
    "taskRu": "Из `route` выведите `route_id, origin_code, destination_code, base_fare`, где `base_fare` меньше среднего значения при `is_international = false`. Сортировка: `base_fare ASC, route_id ASC`.\n\n📋 **Исходные таблицы:** `route` (ожидается строк: 5)",
    "task": "`route` jadvalidan `base_fare` qiymati barcha ichki yo'nalishlar (`is_international = false`) o'rtacha qiymatidan kichik bo'lgan yozuvlarning `route_id, origin_code, destination_code, base_fare` ustunlarini chiqaring. Tartib: `base_fare ASC, route_id ASC`.\n\n📋 **Manba Jadval(lar):** `route` (5 qator kutilmoqda)"
  },
  {
    "id": 9,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "booking"
    ],
    "title": "booking Skalyar Tahlili #9",
    "titleEn": "booking Scalar Threshold (#9)",
    "titleRu": "Скалярный порог (booking) #9",
    "hint": "Avval `SELECT AVG(total_amount) FROM booking WHERE channel = 'WEB'` qiymatini ichki so'rovda toping.",
    "hintEn": "Compute `AVG(total_amount)` inside the scalar subquery filtered by `channel = 'WEB'`.",
    "hintRu": "Вычислите `AVG(total_amount)` во внутреннем подзапросе с условием `channel = 'WEB'`.",
    "expectedSql": "SELECT booking_id, booking_ref, channel, total_amount FROM booking WHERE total_amount > (SELECT AVG(total_amount) FROM booking WHERE channel = 'WEB') ORDER BY total_amount DESC, booking_id ASC",
    "taskUz": "`booking` jadvalidan `total_amount` qiymati barcha WEB kanali buyurtmalari (`channel = 'WEB'`) o'rtacha qiymatidan katta bo'lgan yozuvlarning `booking_id, booking_ref, channel, total_amount` ustunlarini chiqaring. Tartib: `total_amount DESC, booking_id ASC`.\n\n📋 **Manba Jadval(lar):** `booking` (91 qator kutilmoqda)",
    "taskEn": "From `booking`, return `booking_id, booking_ref, channel, total_amount` where `total_amount` is greater than the average `total_amount` where `channel = 'WEB'`. Sort by `total_amount DESC, booking_id ASC`.\n\n📋 **Source Table(s):** `booking` (91 rows expected)",
    "taskRu": "Из `booking` выведите `booking_id, booking_ref, channel, total_amount`, где `total_amount` больше среднего значения при `channel = 'WEB'`. Сортировка: `total_amount DESC, booking_id ASC`.\n\n📋 **Исходные таблицы:** `booking` (ожидается строк: 91)",
    "task": "`booking` jadvalidan `total_amount` qiymati barcha WEB kanali buyurtmalari (`channel = 'WEB'`) o'rtacha qiymatidan katta bo'lgan yozuvlarning `booking_id, booking_ref, channel, total_amount` ustunlarini chiqaring. Tartib: `total_amount DESC, booking_id ASC`.\n\n📋 **Manba Jadval(lar):** `booking` (91 qator kutilmoqda)"
  },
  {
    "id": 10,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "ticket"
    ],
    "title": "ticket Skalyar Tahlili #10",
    "titleEn": "ticket Scalar Threshold (#10)",
    "titleRu": "Скалярный порог (ticket) #10",
    "hint": "Avval `SELECT AVG(price) FROM ticket WHERE fare_class = 'BUSINESS'` qiymatini ichki so'rovda toping.",
    "hintEn": "Compute `AVG(price)` inside the scalar subquery filtered by `fare_class = 'BUSINESS'`.",
    "hintRu": "Вычислите `AVG(price)` во внутреннем подзапросе с условием `fare_class = 'BUSINESS'`.",
    "expectedSql": "SELECT ticket_id, flight_id, fare_class, price FROM ticket WHERE price < (SELECT AVG(price) FROM ticket WHERE fare_class = 'BUSINESS') ORDER BY price DESC, ticket_id ASC",
    "taskUz": "`ticket` jadvalidan `price` qiymati barcha BUSINESS chiptalar (`fare_class = 'BUSINESS'`) o'rtacha qiymatidan kichik bo'lgan yozuvlarning `ticket_id, flight_id, fare_class, price` ustunlarini chiqaring. Tartib: `price DESC, ticket_id ASC`.\n\n📋 **Manba Jadval(lar):** `ticket` (214 qator kutilmoqda)",
    "taskEn": "From `ticket`, return `ticket_id, flight_id, fare_class, price` where `price` is less than the average `price` where `fare_class = 'BUSINESS'`. Sort by `price DESC, ticket_id ASC`.\n\n📋 **Source Table(s):** `ticket` (214 rows expected)",
    "taskRu": "Из `ticket` выведите `ticket_id, flight_id, fare_class, price`, где `price` меньше среднего значения при `fare_class = 'BUSINESS'`. Сортировка: `price DESC, ticket_id ASC`.\n\n📋 **Исходные таблицы:** `ticket` (ожидается строк: 214)",
    "task": "`ticket` jadvalidan `price` qiymati barcha BUSINESS chiptalar (`fare_class = 'BUSINESS'`) o'rtacha qiymatidan kichik bo'lgan yozuvlarning `ticket_id, flight_id, fare_class, price` ustunlarini chiqaring. Tartib: `price DESC, ticket_id ASC`.\n\n📋 **Manba Jadval(lar):** `ticket` (214 qator kutilmoqda)"
  },
  {
    "id": 11,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "maintenance_event"
    ],
    "title": "maintenance_event Skalyar Tahlili #11",
    "titleEn": "maintenance_event Scalar Threshold (#11)",
    "titleRu": "Скалярный порог (maintenance_event) #11",
    "hint": "Avval `SELECT AVG(cost) FROM maintenance_event WHERE event_type = 'AOG'` qiymatini ichki so'rovda toping.",
    "hintEn": "Compute `AVG(cost)` inside the scalar subquery filtered by `event_type = 'AOG'`.",
    "hintRu": "Вычислите `AVG(cost)` во внутреннем подзапросе с условием `event_type = 'AOG'`.",
    "expectedSql": "SELECT event_id, aircraft_id, event_type, cost FROM maintenance_event WHERE cost > (SELECT AVG(cost) FROM maintenance_event WHERE event_type = 'AOG') ORDER BY cost DESC, event_id ASC",
    "taskUz": "`maintenance_event` jadvalidan `cost` qiymati barcha AOG hodisalari (`event_type = 'AOG'`) o'rtacha qiymatidan katta bo'lgan yozuvlarning `event_id, aircraft_id, event_type, cost` ustunlarini chiqaring. Tartib: `cost DESC, event_id ASC`.\n\n📋 **Manba Jadval(lar):** `maintenance_event` (141 qator kutilmoqda)",
    "taskEn": "From `maintenance_event`, return `event_id, aircraft_id, event_type, cost` where `cost` is greater than the average `cost` where `event_type = 'AOG'`. Sort by `cost DESC, event_id ASC`.\n\n📋 **Source Table(s):** `maintenance_event` (141 rows expected)",
    "taskRu": "Из `maintenance_event` выведите `event_id, aircraft_id, event_type, cost`, где `cost` больше среднего значения при `event_type = 'AOG'`. Сортировка: `cost DESC, event_id ASC`.\n\n📋 **Исходные таблицы:** `maintenance_event` (ожидается строк: 141)",
    "task": "`maintenance_event` jadvalidan `cost` qiymati barcha AOG hodisalari (`event_type = 'AOG'`) o'rtacha qiymatidan katta bo'lgan yozuvlarning `event_id, aircraft_id, event_type, cost` ustunlarini chiqaring. Tartib: `cost DESC, event_id ASC`.\n\n📋 **Manba Jadval(lar):** `maintenance_event` (141 qator kutilmoqda)"
  },
  {
    "id": 12,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • Scalar Subquery",
    "tables": [
      "aircraft_type"
    ],
    "title": "aircraft_type Skalyar Tahlili #12",
    "titleEn": "aircraft_type Scalar Threshold (#12)",
    "titleRu": "Скалярный порог (aircraft_type) #12",
    "hint": "Avval `SELECT AVG(range_km) FROM aircraft_type WHERE manufacturer = 'Airbus'` qiymatini ichki so'rovda toping.",
    "hintEn": "Compute `AVG(range_km)` inside the scalar subquery filtered by `manufacturer = 'Airbus'`.",
    "hintRu": "Вычислите `AVG(range_km)` во внутреннем подзапросе с условием `manufacturer = 'Airbus'`.",
    "expectedSql": "SELECT type_code, manufacturer, model, range_km FROM aircraft_type WHERE range_km > (SELECT AVG(range_km) FROM aircraft_type WHERE manufacturer = 'Airbus') ORDER BY range_km DESC, type_code ASC",
    "taskUz": "`aircraft_type` jadvalidan `range_km` qiymati barcha Airbus modellari (`manufacturer = 'Airbus'`) o'rtacha qiymatidan katta bo'lgan yozuvlarning `type_code, manufacturer, model, range_km` ustunlarini chiqaring. Tartib: `range_km DESC, type_code ASC`.\n\n📋 **Manba Jadval(lar):** `aircraft_type` (5 qator kutilmoqda)",
    "taskEn": "From `aircraft_type`, return `type_code, manufacturer, model, range_km` where `range_km` is greater than the average `range_km` where `manufacturer = 'Airbus'`. Sort by `range_km DESC, type_code ASC`.\n\n📋 **Source Table(s):** `aircraft_type` (5 rows expected)",
    "taskRu": "Из `aircraft_type` выведите `type_code, manufacturer, model, range_km`, где `range_km` больше среднего значения при `manufacturer = 'Airbus'`. Сортировка: `range_km DESC, type_code ASC`.\n\n📋 **Исходные таблицы:** `aircraft_type` (ожидается строк: 5)",
    "task": "`aircraft_type` jadvalidan `range_km` qiymati barcha Airbus modellari (`manufacturer = 'Airbus'`) o'rtacha qiymatidan katta bo'lgan yozuvlarning `type_code, manufacturer, model, range_km` ustunlarini chiqaring. Tartib: `range_km DESC, type_code ASC`.\n\n📋 **Manba Jadval(lar):** `aircraft_type` (5 qator kutilmoqda)"
  },
  {
    "id": 13,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • MIN/MAX Subquery",
    "tables": [
      "employee"
    ],
    "title": "MIN(salary) Subquery #13",
    "titleEn": "MIN(salary) Exact Match via Subquery (#13)",
    "titleRu": "Точное совпадение с MIN(salary) #13",
    "hint": "`WHERE salary = MIN(salary)` ishlamaydi! `WHERE salary = (SELECT MIN(salary) FROM employee ...)` yozing.",
    "hintEn": "Aggregate functions cannot be used directly in `WHERE`. Compare `salary = (SELECT MIN(salary) ...)`.",
    "hintRu": "В `WHERE` нельзя писать `MIN()` напрямую — используйте скалярный подзапрос `=`.",
    "expectedSql": "SELECT emp_id, first_name, last_name, salary FROM employee WHERE salary = (SELECT MIN(salary) FROM employee WHERE manager_id IS NOT NULL) AND manager_id IS NOT NULL ORDER BY 1 ASC",
    "taskUz": "`employee` jadvalidan rahbari bor xodimlar orasida eng kam maosh oluvchining `emp_id, first_name, last_name, salary` ustunlarini LIMIT ishlatmasdan subquery orqali chiqaring. Natijani 1-ustun bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee` (1 qator kutilmoqda)",
    "taskEn": "From `employee`, find the row(s) matching the MIN `salary` (with condition manager_id IS NOT NULL) without LIMIT, outputting `emp_id, first_name, last_name, salary`. Sort by column 1 ASC.\n\n📋 **Source Table(s):** `employee` (1 rows expected)",
    "taskRu": "Из `employee` найдите строки со значением `MIN(salary)` (manager_id IS NOT NULL) без LIMIT. Выведите `emp_id, first_name, last_name, salary`, сортировка по 1-му столбцу ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 1)",
    "task": "`employee` jadvalidan rahbari bor xodimlar orasida eng kam maosh oluvchining `emp_id, first_name, last_name, salary` ustunlarini LIMIT ishlatmasdan subquery orqali chiqaring. Natijani 1-ustun bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee` (1 qator kutilmoqda)"
  },
  {
    "id": 14,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • MIN/MAX Subquery",
    "tables": [
      "employee"
    ],
    "title": "MAX(salary) Subquery #14",
    "titleEn": "MAX(salary) Exact Match via Subquery (#14)",
    "titleRu": "Точное совпадение с MAX(salary) #14",
    "hint": "`WHERE salary = MAX(salary)` ishlamaydi! `WHERE salary = (SELECT MAX(salary) FROM employee ...)` yozing.",
    "hintEn": "Aggregate functions cannot be used directly in `WHERE`. Compare `salary = (SELECT MAX(salary) ...)`.",
    "hintRu": "В `WHERE` нельзя писать `MAX()` напрямую — используйте скалярный подзапрос `=`.",
    "expectedSql": "SELECT emp_id, first_name, last_name, salary FROM employee WHERE salary = (SELECT MAX(salary) FROM employee WHERE job_title <> 'CEO') AND job_title <> 'CEO' ORDER BY 1 ASC",
    "taskUz": "`employee` jadvalidan CEO dan tashqari xodimlar orasida eng yuqori maosh oluvchining `emp_id, first_name, last_name, salary` ustunlarini LIMIT ishlatmasdan subquery orqali chiqaring. Natijani 1-ustun bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee` (1 qator kutilmoqda)",
    "taskEn": "From `employee`, find the row(s) matching the MAX `salary` (with condition job_title <> 'CEO') without LIMIT, outputting `emp_id, first_name, last_name, salary`. Sort by column 1 ASC.\n\n📋 **Source Table(s):** `employee` (1 rows expected)",
    "taskRu": "Из `employee` найдите строки со значением `MAX(salary)` (job_title <> 'CEO') без LIMIT. Выведите `emp_id, first_name, last_name, salary`, сортировка по 1-му столбцу ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 1)",
    "task": "`employee` jadvalidan CEO dan tashqari xodimlar orasida eng yuqori maosh oluvchining `emp_id, first_name, last_name, salary` ustunlarini LIMIT ishlatmasdan subquery orqali chiqaring. Natijani 1-ustun bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `employee` (1 qator kutilmoqda)"
  },
  {
    "id": 15,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • MIN/MAX Subquery",
    "tables": [
      "booking"
    ],
    "title": "MAX(total_amount) Subquery #15",
    "titleEn": "MAX(total_amount) Exact Match via Subquery (#15)",
    "titleRu": "Точное совпадение с MAX(total_amount) #15",
    "hint": "`WHERE total_amount = MAX(total_amount)` ishlamaydi! `WHERE total_amount = (SELECT MAX(total_amount) FROM booking ...)` yozing.",
    "hintEn": "Aggregate functions cannot be used directly in `WHERE`. Compare `total_amount = (SELECT MAX(total_amount) ...)`.",
    "hintRu": "В `WHERE` нельзя писать `MAX()` напрямую — используйте скалярный подзапрос `=`.",
    "expectedSql": "SELECT booking_id, booking_ref, channel, total_amount FROM booking WHERE total_amount = (SELECT MAX(total_amount) FROM booking WHERE status = 'CONFIRMED') AND status = 'CONFIRMED' ORDER BY 1 ASC",
    "taskUz": "`booking` jadvalidan CONFIRMED buyurtmalar orasida eng qimmat buyurtmaning `booking_id, booking_ref, channel, total_amount` ustunlarini LIMIT ishlatmasdan subquery orqali chiqaring. Natijani 1-ustun bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking` (1 qator kutilmoqda)",
    "taskEn": "From `booking`, find the row(s) matching the MAX `total_amount` (with condition status = 'CONFIRMED') without LIMIT, outputting `booking_id, booking_ref, channel, total_amount`. Sort by column 1 ASC.\n\n📋 **Source Table(s):** `booking` (1 rows expected)",
    "taskRu": "Из `booking` найдите строки со значением `MAX(total_amount)` (status = 'CONFIRMED') без LIMIT. Выведите `booking_id, booking_ref, channel, total_amount`, сортировка по 1-му столбцу ASC.\n\n📋 **Исходные таблицы:** `booking` (ожидается строк: 1)",
    "task": "`booking` jadvalidan CONFIRMED buyurtmalar orasida eng qimmat buyurtmaning `booking_id, booking_ref, channel, total_amount` ustunlarini LIMIT ishlatmasdan subquery orqali chiqaring. Natijani 1-ustun bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `booking` (1 qator kutilmoqda)"
  },
  {
    "id": 16,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • MIN/MAX Subquery",
    "tables": [
      "maintenance_event"
    ],
    "title": "MAX(cost) Subquery #16",
    "titleEn": "MAX(cost) Exact Match via Subquery (#16)",
    "titleRu": "Точное совпадение с MAX(cost) #16",
    "hint": "`WHERE cost = MAX(cost)` ishlamaydi! `WHERE cost = (SELECT MAX(cost) FROM maintenance_event ...)` yozing.",
    "hintEn": "Aggregate functions cannot be used directly in `WHERE`. Compare `cost = (SELECT MAX(cost) ...)`.",
    "hintRu": "В `WHERE` нельзя писать `MAX()` напрямую — используйте скалярный подзапрос `=`.",
    "expectedSql": "SELECT event_id, aircraft_id, event_type, cost FROM maintenance_event WHERE cost = (SELECT MAX(cost) FROM maintenance_event ) ORDER BY 1 ASC",
    "taskUz": "`maintenance_event` jadvalidan eng qimmat texnik xizmat hodisasining `event_id, aircraft_id, event_type, cost` ustunlarini LIMIT ishlatmasdan subquery orqali chiqaring. Natijani 1-ustun bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event` (1 qator kutilmoqda)",
    "taskEn": "From `maintenance_event`, find the row(s) matching the MAX `cost` (overall) without LIMIT, outputting `event_id, aircraft_id, event_type, cost`. Sort by column 1 ASC.\n\n📋 **Source Table(s):** `maintenance_event` (1 rows expected)",
    "taskRu": "Из `maintenance_event` найдите строки со значением `MAX(cost)` (по всей таблице) без LIMIT. Выведите `event_id, aircraft_id, event_type, cost`, сортировка по 1-му столбцу ASC.\n\n📋 **Исходные таблицы:** `maintenance_event` (ожидается строк: 1)",
    "task": "`maintenance_event` jadvalidan eng qimmat texnik xizmat hodisasining `event_id, aircraft_id, event_type, cost` ustunlarini LIMIT ishlatmasdan subquery orqali chiqaring. Natijani 1-ustun bo'yicha o'sish tartibida saralang.\n\n📋 **Manba Jadval(lar):** `maintenance_event` (1 qator kutilmoqda)"
  },
  {
    "id": 17,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • IN Subquery",
    "tables": [
      "employee",
      "airport"
    ],
    "title": "IN Ro'yxat Subquery #17",
    "titleEn": "IN List Subquery (#17)",
    "titleRu": "Подзапрос со списком IN #17",
    "hint": "`WHERE ustun IN (SELECT ...)` ko'p qatorli ro'yxat qaytaruvchi ichki so'rovlar bilan ishlaydi.",
    "hintEn": "Use `WHERE col IN (SELECT ...)` when the inner query returns a list of matching keys.",
    "hintRu": "Используйте `WHERE столбец IN (SELECT ...)`, когда подзапрос возвращает список значений.",
    "expectedSql": "SELECT emp_id, first_name, last_name, base_airport FROM employee WHERE base_airport IN (SELECT airport_code FROM airport WHERE country_code = 'GB') ORDER BY emp_id ASC",
    "taskUz": "`employee` va `airport` jadvallaridan bazaviy aeroporti Buyuk Britaniyada (`country_code = 'GB'`) joylashgan xodimlarning `emp_id`, `first_name`, `last_name`, `base_airport` ustunlarini `IN (SELECT ...)` bilan toping (`emp_id` ASC).\n\n📋 **Manba Jadval(lar):** `employee, airport` (37 qator kutilmoqda)",
    "taskEn": "Using `IN (SELECT ...)`, list `emp_id`, `first_name`, `last_name`, `base_airport` for employees stationed at airports in `'GB'` (`country_code = 'GB'`). Sort by `emp_id` ASC.\n\n📋 **Source Table(s):** `employee, airport` (37 rows expected)",
    "taskRu": "С помощью `IN (SELECT ...)` выведите `emp_id`, `first_name`, `last_name`, `base_airport` сотрудников, чья база находится в `'GB'` (`airport.country_code = 'GB'`). Сортировка: `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee, airport` (ожидается строк: 37)",
    "task": "`employee` va `airport` jadvallaridan bazaviy aeroporti Buyuk Britaniyada (`country_code = 'GB'`) joylashgan xodimlarning `emp_id`, `first_name`, `last_name`, `base_airport` ustunlarini `IN (SELECT ...)` bilan toping (`emp_id` ASC).\n\n📋 **Manba Jadval(lar):** `employee, airport` (37 qator kutilmoqda)"
  },
  {
    "id": 18,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • IN Subquery",
    "tables": [
      "airport",
      "country"
    ],
    "title": "IN Ro'yxat Subquery #18",
    "titleEn": "IN List Subquery (#18)",
    "titleRu": "Подзапрос со списком IN #18",
    "hint": "`WHERE ustun IN (SELECT ...)` ko'p qatorli ro'yxat qaytaruvchi ichki so'rovlar bilan ishlaydi.",
    "hintEn": "Use `WHERE col IN (SELECT ...)` when the inner query returns a list of matching keys.",
    "hintRu": "Используйте `WHERE столбец IN (SELECT ...)`, когда подзапрос возвращает список значений.",
    "expectedSql": "SELECT airport_code, airport_name, city, country_code FROM airport WHERE country_code IN (SELECT country_code FROM country WHERE region = 'Asia') ORDER BY airport_code ASC",
    "taskUz": "`airport` jadvalidan `region = 'Asia'` mintaqasiga kiruvchi davlatlardagi aeroportlarning `airport_code`, `airport_name`, `city`, `country_code` ustunlarini `IN (SELECT ...)` yordamida chiqaring (`airport_code` ASC).\n\n📋 **Manba Jadval(lar):** `airport, country` (5 qator kutilmoqda)",
    "taskEn": "Find `airport_code`, `airport_name`, `city`, `country_code` from `airport` for countries in `region = 'Asia'` using `IN (SELECT ...)`. Sort by `airport_code` ASC.\n\n📋 **Source Table(s):** `airport, country` (5 rows expected)",
    "taskRu": "Выведите `airport_code`, `airport_name`, `city`, `country_code` аэропортов в странах региона `'Asia'` через `IN (SELECT ...)`. Сортировка: `airport_code` ASC.\n\n📋 **Исходные таблицы:** `airport, country` (ожидается строк: 5)",
    "task": "`airport` jadvalidan `region = 'Asia'` mintaqasiga kiruvchi davlatlardagi aeroportlarning `airport_code`, `airport_name`, `city`, `country_code` ustunlarini `IN (SELECT ...)` yordamida chiqaring (`airport_code` ASC).\n\n📋 **Manba Jadval(lar):** `airport, country` (5 qator kutilmoqda)"
  },
  {
    "id": 19,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • IN Subquery",
    "tables": [
      "aircraft",
      "aircraft_type"
    ],
    "title": "IN Ro'yxat Subquery #19",
    "titleEn": "IN List Subquery (#19)",
    "titleRu": "Подзапрос со списком IN #19",
    "hint": "`WHERE ustun IN (SELECT ...)` ko'p qatorli ro'yxat qaytaruvchi ichki so'rovlar bilan ishlaydi.",
    "hintEn": "Use `WHERE col IN (SELECT ...)` when the inner query returns a list of matching keys.",
    "hintRu": "Используйте `WHERE столбец IN (SELECT ...)`, когда подзапрос возвращает список значений.",
    "expectedSql": "SELECT aircraft_id, registration, type_code, home_base FROM aircraft WHERE type_code IN (SELECT type_code FROM aircraft_type WHERE manufacturer = 'Boeing') ORDER BY aircraft_id ASC",
    "taskUz": "`aircraft` jadvalidan ishlab chiqaruvchisi `'Boeing'` bo'lgan modellarga tegishli samolyotlarning `aircraft_id`, `registration`, `type_code`, `home_base` ustunlarini `IN` podzaproslari bilan toping (`aircraft_id` ASC).\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type` (16 qator kutilmoqda)",
    "taskEn": "Using `IN (SELECT ...)`, find `aircraft_id`, `registration`, `type_code`, `home_base` for all `'Boeing'` aircraft. Sort by `aircraft_id` ASC.\n\n📋 **Source Table(s):** `aircraft, aircraft_type` (16 rows expected)",
    "taskRu": "Через `IN (SELECT ...)` выведите `aircraft_id`, `registration`, `type_code`, `home_base` всех самолётов производителя `'Boeing'`. Сортировка: `aircraft_id` ASC.\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type` (ожидается строк: 16)",
    "task": "`aircraft` jadvalidan ishlab chiqaruvchisi `'Boeing'` bo'lgan modellarga tegishli samolyotlarning `aircraft_id`, `registration`, `type_code`, `home_base` ustunlarini `IN` podzaproslari bilan toping (`aircraft_id` ASC).\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type` (16 qator kutilmoqda)"
  },
  {
    "id": 20,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • IN Subquery",
    "tables": [
      "aircraft",
      "aircraft_type"
    ],
    "title": "IN Ro'yxat Subquery #20",
    "titleEn": "IN List Subquery (#20)",
    "titleRu": "Подзапрос со списком IN #20",
    "hint": "`WHERE ustun IN (SELECT ...)` ko'p qatorli ro'yxat qaytaruvchi ichki so'rovlar bilan ishlaydi.",
    "hintEn": "Use `WHERE col IN (SELECT ...)` when the inner query returns a list of matching keys.",
    "hintRu": "Используйте `WHERE столбец IN (SELECT ...)`, когда подзапрос возвращает список значений.",
    "expectedSql": "SELECT aircraft_id, registration, type_code, status FROM aircraft WHERE type_code IN (SELECT type_code FROM aircraft_type WHERE range_km >= 10000) ORDER BY aircraft_id ASC",
    "taskUz": "`aircraft` jadvalidan uchish masofasi (`range_km`) kamida `10000` km bo'lgan uzoq masofali samolyotlarning `aircraft_id`, `registration`, `type_code`, `status` ustunlarini `IN` sub-so'rovi bilan chiqaring (`aircraft_id` ASC).\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type` (14 qator kutilmoqda)",
    "taskEn": "List `aircraft_id`, `registration`, `type_code`, `status` for aircraft whose `type_code` has `range_km >= 10000` using `IN (SELECT ...)`. Sort by `aircraft_id` ASC.\n\n📋 **Source Table(s):** `aircraft, aircraft_type` (14 rows expected)",
    "taskRu": "Выведите `aircraft_id`, `registration`, `type_code`, `status` самолётов, чья модель имеет `range_km >= 10000`, используя `IN`. Сортировка: `aircraft_id` ASC.\n\n📋 **Исходные таблицы:** `aircraft, aircraft_type` (ожидается строк: 14)",
    "task": "`aircraft` jadvalidan uchish masofasi (`range_km`) kamida `10000` km bo'lgan uzoq masofali samolyotlarning `aircraft_id`, `registration`, `type_code`, `status` ustunlarini `IN` sub-so'rovi bilan chiqaring (`aircraft_id` ASC).\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type` (14 qator kutilmoqda)"
  },
  {
    "id": 21,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • IN Subquery",
    "tables": [
      "booking",
      "passenger"
    ],
    "title": "IN Ro'yxat Subquery #21",
    "titleEn": "IN List Subquery (#21)",
    "titleRu": "Подзапрос со списком IN #21",
    "hint": "`WHERE ustun IN (SELECT ...)` ko'p qatorli ro'yxat qaytaruvchi ichki so'rovlar bilan ishlaydi.",
    "hintEn": "Use `WHERE col IN (SELECT ...)` when the inner query returns a list of matching keys.",
    "hintRu": "Используйте `WHERE столбец IN (SELECT ...)`, когда подзапрос возвращает список значений.",
    "expectedSql": "SELECT booking_id, booking_ref, passenger_id, total_amount FROM booking WHERE passenger_id IN (SELECT passenger_id FROM passenger WHERE frequent_flyer_tier = 'GOLD') ORDER BY total_amount DESC, booking_id ASC",
    "taskUz": "`booking` jadvalidan faqat `'GOLD'` darajali yo'lovchilarga (`passenger.frequent_flyer_tier = 'GOLD'`) tegishli buyurtmalarning `booking_id`, `booking_ref`, `passenger_id`, `total_amount` ustunlarini `IN` bilan chiqaring (`total_amount` DESC, `booking_id` ASC).\n\n📋 **Manba Jadval(lar):** `booking, passenger` (38 qator kutilmoqda)",
    "taskEn": "Using `IN (SELECT ...)`, display `booking_id`, `booking_ref`, `passenger_id`, `total_amount` for `'GOLD'` tier passengers. Sort by `total_amount` DESC, `booking_id` ASC.\n\n📋 **Source Table(s):** `booking, passenger` (38 rows expected)",
    "taskRu": "Через `IN` выведите `booking_id`, `booking_ref`, `passenger_id`, `total_amount` бронирований пассажиров уровня `'GOLD'`. Сортировка: `total_amount` DESC, `booking_id` ASC.\n\n📋 **Исходные таблицы:** `booking, passenger` (ожидается строк: 38)",
    "task": "`booking` jadvalidan faqat `'GOLD'` darajali yo'lovchilarga (`passenger.frequent_flyer_tier = 'GOLD'`) tegishli buyurtmalarning `booking_id`, `booking_ref`, `passenger_id`, `total_amount` ustunlarini `IN` bilan chiqaring (`total_amount` DESC, `booking_id` ASC).\n\n📋 **Manba Jadval(lar):** `booking, passenger` (38 qator kutilmoqda)"
  },
  {
    "id": 22,
    "sector": 1,
    "difficulty": "Easy",
    "source": "W6 S1 • IN Subquery",
    "tables": [
      "flight",
      "route"
    ],
    "title": "IN Ro'yxat Subquery #22",
    "titleEn": "IN List Subquery (#22)",
    "titleRu": "Подзапрос со списком IN #22",
    "hint": "`WHERE ustun IN (SELECT ...)` ko'p qatorli ro'yxat qaytaruvchi ichki so'rovlar bilan ishlaydi.",
    "hintEn": "Use `WHERE col IN (SELECT ...)` when the inner query returns a list of matching keys.",
    "hintRu": "Используйте `WHERE столбец IN (SELECT ...)`, когда подзапрос возвращает список значений.",
    "expectedSql": "SELECT flight_id, flight_no, route_id, status FROM flight WHERE route_id IN (SELECT route_id FROM route WHERE origin_code = 'TAS' OR destination_code = 'TAS') ORDER BY flight_id ASC",
    "taskUz": "`flight` jadvalidan Toshkent (`'TAS'`) dan uchadigan yoki `'TAS'` ga qo'nadigan yo'nalishlardagi (`route`) reyslarning `flight_id`, `flight_no`, `route_id`, `status` ustunlarini `IN` orqali chiqaring (`flight_id` ASC).\n\n📋 **Manba Jadval(lar):** `flight, route` (63 qator kutilmoqda)",
    "taskEn": "Find `flight_id`, `flight_no`, `route_id`, `status` for flights on routes originating or ending at `'TAS'` using `IN (SELECT ...)`. Sort by `flight_id` ASC.\n\n📋 **Source Table(s):** `flight, route` (63 rows expected)",
    "taskRu": "Найдите `flight_id`, `flight_no`, `route_id`, `status` рейсов на маршрутах из/в `'TAS'` через `IN (SELECT ...)`. Сортировка: `flight_id` ASC.\n\n📋 **Исходные таблицы:** `flight, route` (ожидается строк: 63)",
    "task": "`flight` jadvalidan Toshkent (`'TAS'`) dan uchadigan yoki `'TAS'` ga qo'nadigan yo'nalishlardagi (`route`) reyslarning `flight_id`, `flight_no`, `route_id`, `status` ustunlarini `IN` orqali chiqaring (`flight_id` ASC).\n\n📋 **Manba Jadval(lar):** `flight, route` (63 qator kutilmoqda)"
  },
  {
    "id": 23,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "employee"
    ],
    "title": "> ANY Operatori #23",
    "titleEn": "> ANY Subquery Comparison (#23)",
    "titleRu": "Оператор > ANY в подзапросе #23",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE salary > ANY (SELECT salary FROM employee WHERE job_title = 'ENGINEER') AND job_title <> 'ENGINEER' ORDER BY salary DESC, 1 ASC",
    "taskUz": "`employee` jadvalidan `salary` qiymati kamida bitta ENGINEER dan ko'proq (eng kam ENGINEER maoshidan katta) bo'lgan yozuvlarning `emp_id, first_name, last_name, job_title, salary` ustunlarini `> ANY` bilan chiqaring. Tartib: `salary` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `employee` (27 qator kutilmoqda)",
    "taskEn": "From `employee`, find `emp_id, first_name, last_name, job_title, salary` where `salary` is more than at least one ENGINEER (excluding ENGINEERs) using `> ANY (SELECT ...)`. Sort by `salary` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `employee` (27 rows expected)",
    "taskRu": "Из `employee` выведите `emp_id, first_name, last_name, job_title, salary` со значением `salary`, которое больше хотя бы одного ENGINEER (исключая ENGINEER), используя `> ANY`. Сортировка: `salary` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 27)",
    "task": "`employee` jadvalidan `salary` qiymati kamida bitta ENGINEER dan ko'proq (eng kam ENGINEER maoshidan katta) bo'lgan yozuvlarning `emp_id, first_name, last_name, job_title, salary` ustunlarini `> ANY` bilan chiqaring. Tartib: `salary` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `employee` (27 qator kutilmoqda)"
  },
  {
    "id": 24,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "employee"
    ],
    "title": "> ALL Operatori #24",
    "titleEn": "> ALL Subquery Comparison (#24)",
    "titleRu": "Оператор > ALL в подзапросе #24",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE salary > ALL (SELECT salary FROM employee WHERE job_title = 'CABIN CREW') ORDER BY salary DESC, 1 ASC",
    "taskUz": "`employee` jadvalidan `salary` qiymati BARCHA CABIN CREW xodimlaridan ko'proq (eng yuqori CABIN CREW maoshidan katta) bo'lgan yozuvlarning `emp_id, first_name, last_name, job_title, salary` ustunlarini `> ALL` bilan chiqaring. Tartib: `salary` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `employee` (37 qator kutilmoqda)",
    "taskEn": "From `employee`, find `emp_id, first_name, last_name, job_title, salary` where `salary` is more than EVERY CABIN CREW employee using `> ALL (SELECT ...)`. Sort by `salary` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `employee` (37 rows expected)",
    "taskRu": "Из `employee` выведите `emp_id, first_name, last_name, job_title, salary` со значением `salary`, которое больше КАЖДОГО сотрудника CABIN CREW, используя `> ALL`. Сортировка: `salary` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 37)",
    "task": "`employee` jadvalidan `salary` qiymati BARCHA CABIN CREW xodimlaridan ko'proq (eng yuqori CABIN CREW maoshidan katta) bo'lgan yozuvlarning `emp_id, first_name, last_name, job_title, salary` ustunlarini `> ALL` bilan chiqaring. Tartib: `salary` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `employee` (37 qator kutilmoqda)"
  },
  {
    "id": 25,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "employee"
    ],
    "title": "< ANY Operatori #25",
    "titleEn": "< ANY Subquery Comparison (#25)",
    "titleRu": "Оператор < ANY в подзапросе #25",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE salary < ANY (SELECT salary FROM employee WHERE job_title = 'MANAGER') AND job_title <> 'MANAGER' ORDER BY salary DESC, 1 ASC",
    "taskUz": "`employee` jadvalidan `salary` qiymati kamida bitta MANAGER dan kamroq (MANAGER lardan tashqari) bo'lgan yozuvlarning `emp_id, first_name, last_name, job_title, salary` ustunlarini `< ANY` bilan chiqaring. Tartib: `salary` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `employee` (25 qator kutilmoqda)",
    "taskEn": "From `employee`, find `emp_id, first_name, last_name, job_title, salary` where `salary` is less than at least one MANAGER (excluding MANAGERs) using `< ANY (SELECT ...)`. Sort by `salary` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `employee` (25 rows expected)",
    "taskRu": "Из `employee` выведите `emp_id, first_name, last_name, job_title, salary` со значением `salary`, которое меньше хотя бы одного MANAGER (исключая MANAGER), используя `< ANY`. Сортировка: `salary` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 25)",
    "task": "`employee` jadvalidan `salary` qiymati kamida bitta MANAGER dan kamroq (MANAGER lardan tashqari) bo'lgan yozuvlarning `emp_id, first_name, last_name, job_title, salary` ustunlarini `< ANY` bilan chiqaring. Tartib: `salary` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `employee` (25 qator kutilmoqda)"
  },
  {
    "id": 26,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "employee"
    ],
    "title": "< ALL Operatori #26",
    "titleEn": "< ALL Subquery Comparison (#26)",
    "titleRu": "Оператор < ALL в подзапросе #26",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title, salary FROM employee WHERE salary < ALL (SELECT salary FROM employee WHERE job_title = 'DIRECTOR') ORDER BY salary DESC, 1 ASC",
    "taskUz": "`employee` jadvalidan `salary` qiymati BARCHA DIRECTOR lardan kamroq maosh oluvchi xodimlar bo'lgan yozuvlarning `emp_id, first_name, last_name, job_title, salary` ustunlarini `< ALL` bilan chiqaring. Tartib: `salary` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `employee` (41 qator kutilmoqda)",
    "taskEn": "From `employee`, find `emp_id, first_name, last_name, job_title, salary` where `salary` is less than EVERY DIRECTOR using `< ALL (SELECT ...)`. Sort by `salary` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `employee` (41 rows expected)",
    "taskRu": "Из `employee` выведите `emp_id, first_name, last_name, job_title, salary` со значением `salary`, которое меньше КАЖДОГО DIRECTOR, используя `< ALL`. Сортировка: `salary` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 41)",
    "task": "`employee` jadvalidan `salary` qiymati BARCHA DIRECTOR lardan kamroq maosh oluvchi xodimlar bo'lgan yozuvlarning `emp_id, first_name, last_name, job_title, salary` ustunlarini `< ALL` bilan chiqaring. Tartib: `salary` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `employee` (41 qator kutilmoqda)"
  },
  {
    "id": 27,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "employee"
    ],
    "title": "> ALL Operatori #27",
    "titleEn": "> ALL Subquery Comparison (#27)",
    "titleRu": "Оператор > ALL в подзапросе #27",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT emp_id, first_name, last_name, base_airport, salary FROM employee WHERE salary > ALL (SELECT salary FROM employee WHERE base_airport = 'TAS') ORDER BY salary DESC, 1 ASC",
    "taskUz": "`employee` jadvalidan `salary` qiymati Toshkent (`TAS`) bazasidagi BARCHA xodimlardan ko'p maosh oluvchilar bo'lgan yozuvlarning `emp_id, first_name, last_name, base_airport, salary` ustunlarini `> ALL` bilan chiqaring. Tartib: `salary` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `employee` (4 qator kutilmoqda)",
    "taskEn": "From `employee`, find `emp_id, first_name, last_name, base_airport, salary` where `salary` is more than EVERY employee based at `'TAS'` using `> ALL (SELECT ...)`. Sort by `salary` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `employee` (4 rows expected)",
    "taskRu": "Из `employee` выведите `emp_id, first_name, last_name, base_airport, salary` со значением `salary`, которое больше КАЖДОГО сотрудника базы `'TAS'`, используя `> ALL`. Сортировка: `salary` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 4)",
    "task": "`employee` jadvalidan `salary` qiymati Toshkent (`TAS`) bazasidagi BARCHA xodimlardan ko'p maosh oluvchilar bo'lgan yozuvlarning `emp_id, first_name, last_name, base_airport, salary` ustunlarini `> ALL` bilan chiqaring. Tartib: `salary` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `employee` (4 qator kutilmoqda)"
  },
  {
    "id": 28,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "aircraft_type"
    ],
    "title": "> ALL Operatori #28",
    "titleEn": "> ALL Subquery Comparison (#28)",
    "titleRu": "Оператор > ALL в подзапросе #28",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT type_code, manufacturer, model, range_km FROM aircraft_type WHERE range_km > ALL (SELECT range_km FROM aircraft_type WHERE manufacturer = 'Boeing') ORDER BY range_km DESC, 1 ASC",
    "taskUz": "`aircraft_type` jadvalidan `range_km` qiymati BARCHA Boeing modellaridan uzoqroqqa uchuvchi samolyot modellari bo'lgan yozuvlarning `type_code, manufacturer, model, range_km` ustunlarini `> ALL` bilan chiqaring. Tartib: `range_km` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `aircraft_type` (1 qator kutilmoqda)",
    "taskEn": "From `aircraft_type`, find `type_code, manufacturer, model, range_km` where `range_km` is longer `range_km` than EVERY `'Boeing'` model using `> ALL (SELECT ...)`. Sort by `range_km` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `aircraft_type` (1 rows expected)",
    "taskRu": "Из `aircraft_type` выведите `type_code, manufacturer, model, range_km` со значением `range_km`, которое дальше КАЖДОЙ модели `'Boeing'`, используя `> ALL`. Сортировка: `range_km` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `aircraft_type` (ожидается строк: 1)",
    "task": "`aircraft_type` jadvalidan `range_km` qiymati BARCHA Boeing modellaridan uzoqroqqa uchuvchi samolyot modellari bo'lgan yozuvlarning `type_code, manufacturer, model, range_km` ustunlarini `> ALL` bilan chiqaring. Tartib: `range_km` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `aircraft_type` (1 qator kutilmoqda)"
  },
  {
    "id": 29,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "aircraft_type"
    ],
    "title": "> ANY Operatori #29",
    "titleEn": "> ANY Subquery Comparison (#29)",
    "titleRu": "Оператор > ANY в подзапросе #29",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT type_code, manufacturer, model, seats_economy FROM aircraft_type WHERE seats_economy > ANY (SELECT seats_economy FROM aircraft_type WHERE manufacturer = 'Boeing') AND manufacturer <> 'Boeing' ORDER BY seats_economy DESC, 1 ASC",
    "taskUz": "`aircraft_type` jadvalidan `seats_economy` qiymati kamida bitta Boeing modelidan ko'proq ekonom o'rindiqli (Boeing bo'lmagan) modellar bo'lgan yozuvlarning `type_code, manufacturer, model, seats_economy` ustunlarini `> ANY` bilan chiqaring. Tartib: `seats_economy` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `aircraft_type` (3 qator kutilmoqda)",
    "taskEn": "From `aircraft_type`, find `type_code, manufacturer, model, seats_economy` where `seats_economy` is more `seats_economy` than at least one `'Boeing'` (excluding `'Boeing'`) using `> ANY (SELECT ...)`. Sort by `seats_economy` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `aircraft_type` (3 rows expected)",
    "taskRu": "Из `aircraft_type` выведите `type_code, manufacturer, model, seats_economy` со значением `seats_economy`, которое больше эконом-мест, чем хотя бы у одного `'Boeing'` (кроме Boeing), используя `> ANY`. Сортировка: `seats_economy` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `aircraft_type` (ожидается строк: 3)",
    "task": "`aircraft_type` jadvalidan `seats_economy` qiymati kamida bitta Boeing modelidan ko'proq ekonom o'rindiqli (Boeing bo'lmagan) modellar bo'lgan yozuvlarning `type_code, manufacturer, model, seats_economy` ustunlarini `> ANY` bilan chiqaring. Tartib: `seats_economy` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `aircraft_type` (3 qator kutilmoqda)"
  },
  {
    "id": 30,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "route"
    ],
    "title": "> ALL Operatori #30",
    "titleEn": "> ALL Subquery Comparison (#30)",
    "titleRu": "Оператор > ALL в подзапросе #30",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT route_id, origin_code, destination_code, distance_km FROM route WHERE distance_km > ALL (SELECT distance_km FROM route WHERE is_international = false) ORDER BY distance_km DESC, 1 ASC",
    "taskUz": "`route` jadvalidan `distance_km` qiymati BARCHA ichki (`is_international = false`) yo'nalishlardan uzunroq yo'nalishlar bo'lgan yozuvlarning `route_id, origin_code, destination_code, distance_km` ustunlarini `> ALL` bilan chiqaring. Tartib: `distance_km` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `route` (82 qator kutilmoqda)",
    "taskEn": "From `route`, find `route_id, origin_code, destination_code, distance_km` where `distance_km` is longer distance than EVERY domestic route (`is_international = false`) using `> ALL (SELECT ...)`. Sort by `distance_km` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `route` (82 rows expected)",
    "taskRu": "Из `route` выведите `route_id, origin_code, destination_code, distance_km` со значением `distance_km`, которое длиннее КАЖДОГО внутреннего маршрута (`is_international = false`), используя `> ALL`. Сортировка: `distance_km` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `route` (ожидается строк: 82)",
    "task": "`route` jadvalidan `distance_km` qiymati BARCHA ichki (`is_international = false`) yo'nalishlardan uzunroq yo'nalishlar bo'lgan yozuvlarning `route_id, origin_code, destination_code, distance_km` ustunlarini `> ALL` bilan chiqaring. Tartib: `distance_km` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `route` (82 qator kutilmoqda)"
  },
  {
    "id": 31,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "route"
    ],
    "title": "< ALL Operatori #31",
    "titleEn": "< ALL Subquery Comparison (#31)",
    "titleRu": "Оператор < ALL в подзапросе #31",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT route_id, origin_code, destination_code, base_fare FROM route WHERE base_fare < ALL (SELECT base_fare FROM route WHERE is_international = true) ORDER BY base_fare DESC, 1 ASC",
    "taskUz": "`route` jadvalidan `base_fare` qiymati BARCHA xalqaro (`is_international = true`) yo'nalishlardan arzonroq yo'nalishlar bo'lgan yozuvlarning `route_id, origin_code, destination_code, base_fare` ustunlarini `< ALL` bilan chiqaring. Tartib: `base_fare` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `route` (5 qator kutilmoqda)",
    "taskEn": "From `route`, find `route_id, origin_code, destination_code, base_fare` where `base_fare` is cheaper `base_fare` than EVERY international route (`is_international = true`) using `< ALL (SELECT ...)`. Sort by `base_fare` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `route` (5 rows expected)",
    "taskRu": "Из `route` выведите `route_id, origin_code, destination_code, base_fare` со значением `base_fare`, которое дешевле КАЖДОГО международного маршрута (`is_international = true`), используя `< ALL`. Сортировка: `base_fare` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `route` (ожидается строк: 5)",
    "task": "`route` jadvalidan `base_fare` qiymati BARCHA xalqaro (`is_international = true`) yo'nalishlardan arzonroq yo'nalishlar bo'lgan yozuvlarning `route_id, origin_code, destination_code, base_fare` ustunlarini `< ALL` bilan chiqaring. Tartib: `base_fare` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `route` (5 qator kutilmoqda)"
  },
  {
    "id": 32,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "booking"
    ],
    "title": "> ALL Operatori #32",
    "titleEn": "> ALL Subquery Comparison (#32)",
    "titleRu": "Оператор > ALL в подзапросе #32",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT booking_id, booking_ref, channel, total_amount FROM booking WHERE total_amount > ALL (SELECT total_amount FROM booking WHERE channel = 'AGENT') ORDER BY total_amount DESC, 1 ASC",
    "taskUz": "`booking` jadvalidan `total_amount` qiymati AGENT kanali orqali qilingan BARCHA buyurtmalardan qimmatroq buyurtmalar bo'lgan yozuvlarning `booking_id, booking_ref, channel, total_amount` ustunlarini `> ALL` bilan chiqaring. Tartib: `total_amount` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `booking` (15 qator kutilmoqda)",
    "taskEn": "From `booking`, find `booking_id, booking_ref, channel, total_amount` where `total_amount` is higher `total_amount` than EVERY `'AGENT'` channel booking using `> ALL (SELECT ...)`. Sort by `total_amount` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `booking` (15 rows expected)",
    "taskRu": "Из `booking` выведите `booking_id, booking_ref, channel, total_amount` со значением `total_amount`, которое дороже КАЖДОГО бронирования через канал `'AGENT'`, используя `> ALL`. Сортировка: `total_amount` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `booking` (ожидается строк: 15)",
    "task": "`booking` jadvalidan `total_amount` qiymati AGENT kanali orqali qilingan BARCHA buyurtmalardan qimmatroq buyurtmalar bo'lgan yozuvlarning `booking_id, booking_ref, channel, total_amount` ustunlarini `> ALL` bilan chiqaring. Tartib: `total_amount` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `booking` (15 qator kutilmoqda)"
  },
  {
    "id": 33,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "ticket"
    ],
    "title": "> ALL Operatori #33",
    "titleEn": "> ALL Subquery Comparison (#33)",
    "titleRu": "Оператор > ALL в подзапросе #33",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT ticket_id, flight_id, fare_class, price FROM ticket WHERE price > ALL (SELECT price FROM ticket WHERE fare_class = 'ECONOMY') ORDER BY price DESC, 1 ASC",
    "taskUz": "`ticket` jadvalidan `price` qiymati BARCHA `'ECONOMY'` chiptalaridan qimmatroq chiptalar bo'lgan yozuvlarning `ticket_id, flight_id, fare_class, price` ustunlarini `> ALL` bilan chiqaring. Tartib: `price` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `ticket` (14 qator kutilmoqda)",
    "taskEn": "From `ticket`, find `ticket_id, flight_id, fare_class, price` where `price` is higher `price` than EVERY `'ECONOMY'` ticket using `> ALL (SELECT ...)`. Sort by `price` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `ticket` (14 rows expected)",
    "taskRu": "Из `ticket` выведите `ticket_id, flight_id, fare_class, price` со значением `price`, которое дороже КАЖДОГО билета `'ECONOMY'`, используя `> ALL`. Сортировка: `price` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `ticket` (ожидается строк: 14)",
    "task": "`ticket` jadvalidan `price` qiymati BARCHA `'ECONOMY'` chiptalaridan qimmatroq chiptalar bo'lgan yozuvlarning `ticket_id, flight_id, fare_class, price` ustunlarini `> ALL` bilan chiqaring. Tartib: `price` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `ticket` (14 qator kutilmoqda)"
  },
  {
    "id": 34,
    "sector": 1,
    "difficulty": "Medium",
    "source": "W6 S1 • ANY & ALL Operators",
    "tables": [
      "maintenance_event"
    ],
    "title": "> ALL Operatori #34",
    "titleEn": "> ALL Subquery Comparison (#34)",
    "titleRu": "Оператор > ALL в подзапросе #34",
    "hint": "`> ANY` = eng kichigidan katta; `> ALL` = eng kattasidan katta; `< ALL` = eng kichigidan kichik.",
    "hintEn": "`> ANY` means greater than the minimum; `> ALL` means greater than the maximum; `< ALL` means less than the minimum.",
    "hintRu": "`> ANY` — больше минимума; `> ALL` — больше максимума; `< ALL` — меньше минимума.",
    "expectedSql": "SELECT event_id, aircraft_id, event_type, cost FROM maintenance_event WHERE cost > ALL (SELECT cost FROM maintenance_event WHERE event_type = 'LINE') ORDER BY cost DESC, 1 ASC",
    "taskUz": "`maintenance_event` jadvalidan `cost` qiymati BARCHA `'LINE'` tekshiruvlaridan qimmatroq texnik xizmat hodisalari bo'lgan yozuvlarning `event_id, aircraft_id, event_type, cost` ustunlarini `> ALL` bilan chiqaring. Tartib: `cost` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `maintenance_event` (3 qator kutilmoqda)",
    "taskEn": "From `maintenance_event`, find `event_id, aircraft_id, event_type, cost` where `cost` is more expensive than EVERY `'LINE'` maintenance event using `> ALL (SELECT ...)`. Sort by `cost` DESC, col 1 ASC.\n\n📋 **Source Table(s):** `maintenance_event` (3 rows expected)",
    "taskRu": "Из `maintenance_event` выведите `event_id, aircraft_id, event_type, cost` со значением `cost`, которое дороже КАЖДОГО события типа `'LINE'`, используя `> ALL`. Сортировка: `cost` DESC, 1-й столбец ASC.\n\n📋 **Исходные таблицы:** `maintenance_event` (ожидается строк: 3)",
    "task": "`maintenance_event` jadvalidan `cost` qiymati BARCHA `'LINE'` tekshiruvlaridan qimmatroq texnik xizmat hodisalari bo'lgan yozuvlarning `event_id, aircraft_id, event_type, cost` ustunlarini `> ALL` bilan chiqaring. Tartib: `cost` DESC, 1-ustun ASC.\n\n📋 **Manba Jadval(lar):** `maintenance_event` (3 qator kutilmoqda)"
  },
  {
    "id": 35,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • NOT IN NULL Trap",
    "tables": [
      "employee"
    ],
    "title": "NOT IN va NULL Tuzog'i #35",
    "titleEn": "NULL-Safe NOT IN Subquery (#35)",
    "titleRu": "Безопасный NOT IN и ловушка NULL #35",
    "hint": "`x NOT IN (1, 2, NULL)` -> har doim UNKNOWN/FALSE bo'ladi! Shu bois ichki so'rovga `WHERE ustun IS NOT NULL` qo'shish shart.",
    "hintEn": "`x NOT IN (..., NULL)` always returns 0 rows! Always add `WHERE col IS NOT NULL` inside the subquery.",
    "hintRu": "При наличии `NULL` в списке `NOT IN` возвращает 0 строк! Добавляйте `WHERE столбец IS NOT NULL` внутрь подзапроса.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title FROM employee WHERE emp_id NOT IN (SELECT manager_id FROM employee WHERE manager_id IS NOT NULL) ORDER BY emp_id ASC",
    "taskUz": "Hech kimga rahbarlik (manager) qilmaydigan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title` ustunlarini `NOT IN` yordamida toping. DIQQAT: `manager_id` da `NULL` borligi sababli `NOT IN` bo'sh chiqmasligi uchun ichki so'rovda `NULL` ni chiqarib tashlang! Tartib: `emp_id` ASC.\n\n📋 **Manba Jadval(lar):** `employee` (33 qator kutilmoqda)",
    "taskEn": "Find employees who do not manage anyone (`emp_id`, `first_name`, `last_name`, `job_title`) using `NOT IN`. IMPORTANT: filter out `NULL` inside the subquery (`WHERE manager_id IS NOT NULL`) so `NOT IN` does not return 0 rows! Sort by `emp_id` ASC.\n\n📋 **Source Table(s):** `employee` (33 rows expected)",
    "taskRu": "Найдите сотрудников, никем не руководящих (`emp_id`, `first_name`, `last_name`, `job_title`), через `NOT IN`. ВАЖНО: исключите `NULL` во внутреннем подзапросе (`WHERE manager_id IS NOT NULL`), иначе результат будет пуст! Сортировка: `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 33)",
    "task": "Hech kimga rahbarlik (manager) qilmaydigan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title` ustunlarini `NOT IN` yordamida toping. DIQQAT: `manager_id` da `NULL` borligi sababli `NOT IN` bo'sh chiqmasligi uchun ichki so'rovda `NULL` ni chiqarib tashlang! Tartib: `emp_id` ASC.\n\n📋 **Manba Jadval(lar):** `employee` (33 qator kutilmoqda)"
  },
  {
    "id": 36,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • NOT IN NULL Trap",
    "tables": [
      "airport",
      "employee"
    ],
    "title": "NOT IN va NULL Tuzog'i #36",
    "titleEn": "NULL-Safe NOT IN Subquery (#36)",
    "titleRu": "Безопасный NOT IN и ловушка NULL #36",
    "hint": "`x NOT IN (1, 2, NULL)` -> har doim UNKNOWN/FALSE bo'ladi! Shu bois ichki so'rovga `WHERE ustun IS NOT NULL` qo'shish shart.",
    "hintEn": "`x NOT IN (..., NULL)` always returns 0 rows! Always add `WHERE col IS NOT NULL` inside the subquery.",
    "hintRu": "При наличии `NULL` в списке `NOT IN` возвращает 0 строк! Добавляйте `WHERE столбец IS NOT NULL` внутрь подзапроса.",
    "expectedSql": "SELECT airport_code, airport_name, country_code FROM airport WHERE airport_code NOT IN (SELECT base_airport FROM employee WHERE base_airport IS NOT NULL) ORDER BY airport_code ASC",
    "taskUz": "Birorta ham xodim bazasi sifatida belgilanmagan aeroportlarning `airport_code`, `airport_name`, `country_code` ustunlarini `NOT IN` (ichki so'rovda `IS NOT NULL` bilan) toping (`airport_code` ASC).\n\n📋 **Manba Jadval(lar):** `airport, employee` (19 qator kutilmoqda)",
    "taskEn": "Using `NOT IN` with `IS NOT NULL`, list `airport_code`, `airport_name`, `country_code` for airports that are not assigned as any employee's `base_airport`. Sort by `airport_code` ASC.\n\n📋 **Source Table(s):** `airport, employee` (19 rows expected)",
    "taskRu": "Через `NOT IN` (с проверкой `IS NOT NULL`) выведите `airport_code`, `airport_name`, `country_code` аэропортов, не указанных как `base_airport` ни у одного сотрудника (`airport_code` ASC).\n\n📋 **Исходные таблицы:** `airport, employee` (ожидается строк: 19)",
    "task": "Birorta ham xodim bazasi sifatida belgilanmagan aeroportlarning `airport_code`, `airport_name`, `country_code` ustunlarini `NOT IN` (ichki so'rovda `IS NOT NULL` bilan) toping (`airport_code` ASC).\n\n📋 **Manba Jadval(lar):** `airport, employee` (19 qator kutilmoqda)"
  },
  {
    "id": 37,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • NOT IN NULL Trap",
    "tables": [
      "employee",
      "flight"
    ],
    "title": "NOT IN va NULL Tuzog'i #37",
    "titleEn": "NULL-Safe NOT IN Subquery (#37)",
    "titleRu": "Безопасный NOT IN и ловушка NULL #37",
    "hint": "`x NOT IN (1, 2, NULL)` -> har doim UNKNOWN/FALSE bo'ladi! Shu bois ichki so'rovga `WHERE ustun IS NOT NULL` qo'shish shart.",
    "hintEn": "`x NOT IN (..., NULL)` always returns 0 rows! Always add `WHERE col IS NOT NULL` inside the subquery.",
    "hintRu": "При наличии `NULL` в списке `NOT IN` возвращает 0 строк! Добавляйте `WHERE столбец IS NOT NULL` внутрь подзапроса.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title FROM employee WHERE emp_id NOT IN (SELECT captain_id FROM flight WHERE captain_id IS NOT NULL) ORDER BY emp_id ASC",
    "taskUz": "Birorta ham reysda kapitan (`captain_id`) bo'lmagan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title` ustunlarini `NOT IN` (ichki `WHERE captain_id IS NOT NULL` bilan) toping (`emp_id` ASC).\n\n📋 **Manba Jadval(lar):** `employee, flight` (38 qator kutilmoqda)",
    "taskEn": "Find `emp_id`, `first_name`, `last_name`, `job_title` for employees who have never served as `captain_id` on any flight using NULL-safe `NOT IN`. Sort by `emp_id` ASC.\n\n📋 **Source Table(s):** `employee, flight` (38 rows expected)",
    "taskRu": "Выведите `emp_id`, `first_name`, `last_name`, `job_title` сотрудников, ни разу не бывших `captain_id` в `flight`, через безопасный `NOT IN`. Сортировка: `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee, flight` (ожидается строк: 38)",
    "task": "Birorta ham reysda kapitan (`captain_id`) bo'lmagan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title` ustunlarini `NOT IN` (ichki `WHERE captain_id IS NOT NULL` bilan) toping (`emp_id` ASC).\n\n📋 **Manba Jadval(lar):** `employee, flight` (38 qator kutilmoqda)"
  },
  {
    "id": 38,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • NOT IN NULL Trap",
    "tables": [
      "employee",
      "maintenance_event"
    ],
    "title": "NOT IN va NULL Tuzog'i #38",
    "titleEn": "NULL-Safe NOT IN Subquery (#38)",
    "titleRu": "Безопасный NOT IN и ловушка NULL #38",
    "hint": "`x NOT IN (1, 2, NULL)` -> har doim UNKNOWN/FALSE bo'ladi! Shu bois ichki so'rovga `WHERE ustun IS NOT NULL` qo'shish shart.",
    "hintEn": "`x NOT IN (..., NULL)` always returns 0 rows! Always add `WHERE col IS NOT NULL` inside the subquery.",
    "hintRu": "При наличии `NULL` в списке `NOT IN` возвращает 0 строк! Добавляйте `WHERE столбец IS NOT NULL` внутрь подзапроса.",
    "expectedSql": "SELECT emp_id, first_name, last_name, job_title FROM employee WHERE emp_id NOT IN (SELECT engineer_id FROM maintenance_event WHERE engineer_id IS NOT NULL) ORDER BY emp_id ASC",
    "taskUz": "Hech qachon texnik xizmat (`maintenance_event.engineer_id`) o'tkazmagan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title` ustunlarini xavfsiz `NOT IN` bilan chiqaring (`emp_id` ASC).\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event` (41 qator kutilmoqda)",
    "taskEn": "List `emp_id`, `first_name`, `last_name`, `job_title` for employees who are not listed as `engineer_id` in `maintenance_event`, using NULL-safe `NOT IN`. Sort by `emp_id` ASC.\n\n📋 **Source Table(s):** `employee, maintenance_event` (41 rows expected)",
    "taskRu": "Выведите `emp_id`, `first_name`, `last_name`, `job_title` сотрудников без записей в `maintenance_event.engineer_id`, используя `NOT IN` с `IS NOT NULL`. Сортировка: `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee, maintenance_event` (ожидается строк: 41)",
    "task": "Hech qachon texnik xizmat (`maintenance_event.engineer_id`) o'tkazmagan xodimlarning `emp_id`, `first_name`, `last_name`, `job_title` ustunlarini xavfsiz `NOT IN` bilan chiqaring (`emp_id` ASC).\n\n📋 **Manba Jadval(lar):** `employee, maintenance_event` (41 qator kutilmoqda)"
  },
  {
    "id": 39,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • SELECT Scalar Subquery",
    "tables": [
      "employee"
    ],
    "title": "SELECT Ichidagi Skalyar Subquery #39",
    "titleEn": "Scalar Subquery in SELECT List (#39)",
    "titleRu": "Скалярный подзапрос в SELECT #39",
    "hint": "`SELECT` ro'yxatiga bir qiymat qaytaruvchi `(SELECT SUM(...) ...)` yoki `(SELECT AVG(...) ...)` qo'shib foiz hisoblang (`100.0 * ...`).",
    "hintEn": "Embed scalar `(SELECT SUM(...))` or `(SELECT AVG(...))` subqueries directly in `SELECT`, multiplying by `100.0` before dividing.",
    "hintRu": "Вставьте скалярный подзапрос `(SELECT SUM/AVG ...)` прямо в `SELECT`, умножая числитель на `100.0`.",
    "expectedSql": "SELECT e.emp_id, e.last_name, e.salary, (SELECT SUM(salary) FROM employee) AS total_payroll, ROUND(100.0 * e.salary / (SELECT SUM(salary) FROM employee), 2) AS salary_pct FROM employee e ORDER BY e.salary DESC, e.emp_id ASC",
    "taskUz": "`employee` jadvalidan har bir xodim uchun `emp_id`, `last_name`, `salary`, barcha xodimlar umumiy maosh fondi (`total_payroll` — SELECT subquery) hamda ushbu xodim maoshining umumiy fonddagi foiz ulushini (`salary_pct`, 2 kasrgacha `ROUND`) chiqaring. Tartib: `salary` DESC, `emp_id` ASC.\n\n📋 **Manba Jadval(lar):** `employee` (46 qator kutilmoqda)",
    "taskEn": "For every employee in `employee`, output `emp_id`, `last_name`, `salary`, total company payroll (`total_payroll` via SELECT subquery), and percentage share of total payroll (`salary_pct`, rounded to 2 decimals via `100.0 * ...`). Sort by `salary` DESC, `emp_id` ASC.\n\n📋 **Source Table(s):** `employee` (46 rows expected)",
    "taskRu": "Для каждого сотрудника в `employee` выведите `emp_id`, `last_name`, `salary`, общий фонд зарплат (`total_payroll` подзапросом в SELECT) и долю в % (`salary_pct`, округление до 2 знаков). Сортировка: `salary` DESC, `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 46)",
    "task": "`employee` jadvalidan har bir xodim uchun `emp_id`, `last_name`, `salary`, barcha xodimlar umumiy maosh fondi (`total_payroll` — SELECT subquery) hamda ushbu xodim maoshining umumiy fonddagi foiz ulushini (`salary_pct`, 2 kasrgacha `ROUND`) chiqaring. Tartib: `salary` DESC, `emp_id` ASC.\n\n📋 **Manba Jadval(lar):** `employee` (46 qator kutilmoqda)"
  },
  {
    "id": 40,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • SELECT Scalar Subquery",
    "tables": [
      "employee"
    ],
    "title": "SELECT Ichidagi Skalyar Subquery #40",
    "titleEn": "Scalar Subquery in SELECT List (#40)",
    "titleRu": "Скалярный подзапрос в SELECT #40",
    "hint": "`SELECT` ro'yxatiga bir qiymat qaytaruvchi `(SELECT SUM(...) ...)` yoki `(SELECT AVG(...) ...)` qo'shib foiz hisoblang (`100.0 * ...`).",
    "hintEn": "Embed scalar `(SELECT SUM(...))` or `(SELECT AVG(...))` subqueries directly in `SELECT`, multiplying by `100.0` before dividing.",
    "hintRu": "Вставьте скалярный подзапрос `(SELECT SUM/AVG ...)` прямо в `SELECT`, умножая числитель на `100.0`.",
    "expectedSql": "SELECT e.emp_id, e.last_name, e.job_title, e.salary, (SELECT ROUND(AVG(salary), 2) FROM employee WHERE base_airport = 'LHR') AS lhr_avg_sal FROM employee e WHERE e.base_airport <> 'LHR' AND e.salary > (SELECT AVG(salary) FROM employee WHERE base_airport = 'LHR') ORDER BY e.salary DESC, e.emp_id ASC",
    "taskUz": "`'LHR'` bazasidan TASHQARIDA ishlovchi, lekin maoshi `'LHR'` bazasi o'rtacha maoshidan katta bo'lgan xodimlarning `emp_id`, `last_name`, `job_title`, `salary` hamda `'LHR'` o'rtacha maoshini (`lhr_avg_sal`, 2 kasrgacha ROUND) chiqaring (`salary` DESC, `emp_id` ASC).\n\n📋 **Manba Jadval(lar):** `employee` (7 qator kutilmoqda)",
    "taskEn": "Find employees outside `'LHR'` (`base_airport <> 'LHR'`) earning more than the average salary at `'LHR'`. Output `emp_id`, `last_name`, `job_title`, `salary`, and `'LHR'` average (`lhr_avg_sal`, rounded to 2 decimals). Sort by `salary` DESC, `emp_id` ASC.\n\n📋 **Source Table(s):** `employee` (7 rows expected)",
    "taskRu": "Найдите сотрудников вне `'LHR'`, получающих больше средней зарплаты базы `'LHR'`. Выведите `emp_id`, `last_name`, `job_title`, `salary` и `lhr_avg_sal` (округление до 2 знаков). Сортировка: `salary` DESC, `emp_id` ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 7)",
    "task": "`'LHR'` bazasidan TASHQARIDA ishlovchi, lekin maoshi `'LHR'` bazasi o'rtacha maoshidan katta bo'lgan xodimlarning `emp_id`, `last_name`, `job_title`, `salary` hamda `'LHR'` o'rtacha maoshini (`lhr_avg_sal`, 2 kasrgacha ROUND) chiqaring (`salary` DESC, `emp_id` ASC).\n\n📋 **Manba Jadval(lar):** `employee` (7 qator kutilmoqda)"
  },
  {
    "id": 41,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • SELECT Scalar Subquery",
    "tables": [
      "aircraft_type"
    ],
    "title": "SELECT Ichidagi Skalyar Subquery #41",
    "titleEn": "Scalar Subquery in SELECT List (#41)",
    "titleRu": "Скалярный подзапрос в SELECT #41",
    "hint": "`SELECT` ro'yxatiga bir qiymat qaytaruvchi `(SELECT SUM(...) ...)` yoki `(SELECT AVG(...) ...)` qo'shib foiz hisoblang (`100.0 * ...`).",
    "hintEn": "Embed scalar `(SELECT SUM(...))` or `(SELECT AVG(...))` subqueries directly in `SELECT`, multiplying by `100.0` before dividing.",
    "hintRu": "Вставьте скалярный подзапрос `(SELECT SUM/AVG ...)` прямо в `SELECT`, умножая числитель на `100.0`.",
    "expectedSql": "SELECT t.type_code, t.model, t.range_km, (SELECT ROUND(AVG(range_km), 2) FROM aircraft_type) AS fleet_avg_range FROM aircraft_type t WHERE t.range_km > (SELECT AVG(range_km) FROM aircraft_type) ORDER BY t.range_km DESC",
    "taskUz": "`aircraft_type` jadvalidan uchish masofasi (`range_km`) umumiy modellar o'rtachasidan katta modellarning `type_code`, `model`, `range_km` va umumiy o'rtachani (`fleet_avg_range`, 2 kasrgacha ROUND) chiqaring (`range_km` DESC).\n\n📋 **Manba Jadval(lar):** `aircraft_type` (5 qator kutilmoqda)",
    "taskEn": "From `aircraft_type`, list `type_code`, `model`, `range_km`, and overall average range (`fleet_avg_range`, rounded to 2 decimals) for models exceeding the overall average `range_km`. Sort by `range_km` DESC.\n\n📋 **Source Table(s):** `aircraft_type` (5 rows expected)",
    "taskRu": "Из `aircraft_type` выведите `type_code`, `model`, `range_km` и общее среднее (`fleet_avg_range`, 2 знака) для моделей с дальностью выше средней. Сортировка: `range_km` DESC.\n\n📋 **Исходные таблицы:** `aircraft_type` (ожидается строк: 5)",
    "task": "`aircraft_type` jadvalidan uchish masofasi (`range_km`) umumiy modellar o'rtachasidan katta modellarning `type_code`, `model`, `range_km` va umumiy o'rtachani (`fleet_avg_range`, 2 kasrgacha ROUND) chiqaring (`range_km` DESC).\n\n📋 **Manba Jadval(lar):** `aircraft_type` (5 qator kutilmoqda)"
  },
  {
    "id": 42,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • SELECT Scalar Subquery",
    "tables": [
      "booking"
    ],
    "title": "SELECT Ichidagi Skalyar Subquery #42",
    "titleEn": "Scalar Subquery in SELECT List (#42)",
    "titleRu": "Скалярный подзапрос в SELECT #42",
    "hint": "`SELECT` ro'yxatiga bir qiymat qaytaruvchi `(SELECT SUM(...) ...)` yoki `(SELECT AVG(...) ...)` qo'shib foiz hisoblang (`100.0 * ...`).",
    "hintEn": "Embed scalar `(SELECT SUM(...))` or `(SELECT AVG(...))` subqueries directly in `SELECT`, multiplying by `100.0` before dividing.",
    "hintRu": "Вставьте скалярный подзапрос `(SELECT SUM/AVG ...)` прямо в `SELECT`, умножая числитель на `100.0`.",
    "expectedSql": "SELECT b.booking_id, b.booking_ref, b.total_amount, (SELECT COUNT(*) FROM booking WHERE status = 'CONFIRMED') AS confirmed_cnt, ROUND(100.0 * b.total_amount / (SELECT SUM(total_amount) FROM booking), 2) AS amount_pct FROM booking b WHERE b.status = 'CONFIRMED' ORDER BY b.total_amount DESC, b.booking_id ASC",
    "taskUz": "`booking` jadvalidan `'CONFIRMED'` buyurtmalarning `booking_id`, `booking_ref`, `total_amount`, jami tasdiqlangan buyurtmalar sonini (`confirmed_cnt`) hamda buyurtma summasining barcha buyurtmalar jami summasidagi foizini (`amount_pct`, 2 kasrgacha) chiqaring (`total_amount` DESC, `booking_id` ASC).\n\n📋 **Manba Jadval(lar):** `booking` (207 qator kutilmoqda)",
    "taskEn": "For `'CONFIRMED'` rows in `booking`, show `booking_id`, `booking_ref`, `total_amount`, total confirmed count (`confirmed_cnt`), and percentage of total booking revenue (`amount_pct`, rounded to 2 decimals). Sort by `total_amount` DESC, `booking_id` ASC.\n\n📋 **Source Table(s):** `booking` (207 rows expected)",
    "taskRu": "Для `'CONFIRMED'` броней из `booking` выведите `booking_id`, `booking_ref`, `total_amount`, число подтверждённых (`confirmed_cnt`) и долю в % от общей суммы (`amount_pct`, 2 знака). Сортировка: `total_amount` DESC, `booking_id` ASC.\n\n📋 **Исходные таблицы:** `booking` (ожидается строк: 207)",
    "task": "`booking` jadvalidan `'CONFIRMED'` buyurtmalarning `booking_id`, `booking_ref`, `total_amount`, jami tasdiqlangan buyurtmalar sonini (`confirmed_cnt`) hamda buyurtma summasining barcha buyurtmalar jami summasidagi foizini (`amount_pct`, 2 kasrgacha) chiqaring (`total_amount` DESC, `booking_id` ASC).\n\n📋 **Manba Jadval(lar):** `booking` (207 qator kutilmoqda)"
  },
  {
    "id": 43,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • Derived Table in FROM",
    "tables": [
      "employee"
    ],
    "title": "FROM Ichidagi Derived Table #43",
    "titleEn": "Derived Table in FROM Clause (#43)",
    "titleRu": "Производная таблица в FROM #43",
    "hint": "`FROM (SELECT ... GROUP BY ...) x` ga albatta taxallus (`x`) bering va tashqida agregatlar o'rtachasi/maksimumini hisoblang.",
    "hintEn": "Always give an alias (`x`) to `FROM (SELECT ... GROUP BY ...) x` so outer clauses can reference its aggregated columns.",
    "hintRu": "Всегда задавайте псевдоним (`x`) производной таблице `FROM (SELECT ... GROUP BY ...) x`.",
    "expectedSql": "SELECT x.base_airport, x.emp_cnt, x.avg_sal FROM (SELECT base_airport, COUNT(*) AS emp_cnt, ROUND(AVG(salary), 2) AS avg_sal FROM employee GROUP BY base_airport) x WHERE x.avg_sal > (SELECT AVG(salary) FROM employee) ORDER BY x.avg_sal DESC, x.base_airport ASC",
    "taskUz": "`FROM` ichida derived table yarating: har bir `base_airport` bo'yicha xodimlar soni (`emp_cnt`) va o'rtacha maoshni (`avg_sal`, 2 kasr) hisoblang. Tashqi so'rovda faqat `avg_sal` qiymati butun kompaniya o'rtacha maoshidan katta bo'lgan bazalarni chiqaring (`avg_sal` DESC, `base_airport` ASC).\n\n📋 **Manba Jadval(lar):** `employee` (1 qator kutilmoqda)",
    "taskEn": "Use a derived table in `FROM` computing `base_airport`, `emp_cnt`, and `avg_sal` (rounded to 2 decimals). Return only bases whose `avg_sal` exceeds the overall company average salary. Sort by `avg_sal` DESC, `base_airport` ASC.\n\n📋 **Source Table(s):** `employee` (1 rows expected)",
    "taskRu": "В производной таблице (`FROM`) посчитайте по `base_airport` число сотрудников (`emp_cnt`) и среднюю зарплату (`avg_sal`, 2 знака). Выведите базы, где `avg_sal` выше средней зарплаты по всей компании (`avg_sal` DESC, `base_airport` ASC).\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 1)",
    "task": "`FROM` ichida derived table yarating: har bir `base_airport` bo'yicha xodimlar soni (`emp_cnt`) va o'rtacha maoshni (`avg_sal`, 2 kasr) hisoblang. Tashqi so'rovda faqat `avg_sal` qiymati butun kompaniya o'rtacha maoshidan katta bo'lgan bazalarni chiqaring (`avg_sal` DESC, `base_airport` ASC).\n\n📋 **Manba Jadval(lar):** `employee` (1 qator kutilmoqda)"
  },
  {
    "id": 44,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • Derived Table in FROM",
    "tables": [
      "employee"
    ],
    "title": "FROM Ichidagi Derived Table #44",
    "titleEn": "Derived Table in FROM Clause (#44)",
    "titleRu": "Производная таблица в FROM #44",
    "hint": "`FROM (SELECT ... GROUP BY ...) x` ga albatta taxallus (`x`) bering va tashqida agregatlar o'rtachasi/maksimumini hisoblang.",
    "hintEn": "Always give an alias (`x`) to `FROM (SELECT ... GROUP BY ...) x` so outer clauses can reference its aggregated columns.",
    "hintRu": "Всегда задавайте псевдоним (`x`) производной таблице `FROM (SELECT ... GROUP BY ...) x`.",
    "expectedSql": "SELECT x.job_title, x.emp_cnt, x.avg_sal FROM (SELECT job_title, COUNT(*) AS emp_cnt, ROUND(AVG(salary), 2) AS avg_sal FROM employee WHERE job_title <> 'CEO' GROUP BY job_title) x WHERE x.avg_sal = (SELECT MAX(y.avg_sal) FROM (SELECT ROUND(AVG(salary), 2) AS avg_sal FROM employee WHERE job_title <> 'CEO' GROUP BY job_title) y) ORDER BY x.job_title ASC",
    "taskUz": "LIMIT ishlatmasdan `'CEO'` dan tashqari lavozimlar orasida eng yuqori o'rtacha maoshga (`avg_sal`, 2 kasr) ega lavozimni (`job_title`, `emp_cnt`, `avg_sal`) `FROM` ichidagi derived table orqali toping (`job_title` ASC).\n\n📋 **Manba Jadval(lar):** `employee` (1 qator kutilmoqda)",
    "taskEn": "Without `LIMIT`, find the non-CEO `job_title` (`job_title`, `emp_cnt`, `avg_sal` rounded to 2 decimals) with the highest average salary using derived tables in `FROM`. Sort by `job_title` ASC.\n\n📋 **Source Table(s):** `employee` (1 rows expected)",
    "taskRu": "Без `LIMIT` найдите должность (кроме `'CEO'`) с самой высокой средней зарплатой (`job_title`, `emp_cnt`, `avg_sal`, 2 знака), используя производные таблицы в `FROM`. Сортировка: `job_title` ASC.\n\n📋 **Исходные таблицы:** `employee` (ожидается строк: 1)",
    "task": "LIMIT ishlatmasdan `'CEO'` dan tashqari lavozimlar orasida eng yuqori o'rtacha maoshga (`avg_sal`, 2 kasr) ega lavozimni (`job_title`, `emp_cnt`, `avg_sal`) `FROM` ichidagi derived table orqali toping (`job_title` ASC).\n\n📋 **Manba Jadval(lar):** `employee` (1 qator kutilmoqda)"
  },
  {
    "id": 45,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • Derived Table in FROM",
    "tables": [
      "airport",
      "employee"
    ],
    "title": "FROM Ichidagi Derived Table #45",
    "titleEn": "Derived Table in FROM Clause (#45)",
    "titleRu": "Производная таблица в FROM #45",
    "hint": "`FROM (SELECT ... GROUP BY ...) x` ga albatta taxallus (`x`) bering va tashqida agregatlar o'rtachasi/maksimumini hisoblang.",
    "hintEn": "Always give an alias (`x`) to `FROM (SELECT ... GROUP BY ...) x` so outer clauses can reference its aggregated columns.",
    "hintRu": "Всегда задавайте псевдоним (`x`) производной таблице `FROM (SELECT ... GROUP BY ...) x`.",
    "expectedSql": "SELECT a.airport_code, a.city, x.emp_cnt, x.total_payroll FROM airport a JOIN (SELECT base_airport, COUNT(*) AS emp_cnt, SUM(salary) AS total_payroll FROM employee GROUP BY base_airport) x ON a.airport_code = x.base_airport ORDER BY x.total_payroll DESC, a.airport_code ASC",
    "taskUz": "`FROM` ichida har bir `base_airport` uchun xodimlar soni (`emp_cnt`) va jami maosh fondini (`total_payroll`) hisoblab, uni `airport` jadvaliga JOIN qiling va `airport_code`, `city`, `emp_cnt`, `total_payroll` ustunlarini chiqaring (`total_payroll` DESC, `airport_code` ASC).\n\n📋 **Manba Jadval(lar):** `airport, employee` (5 qator kutilmoqda)",
    "taskEn": "Compute `base_airport`, `emp_cnt`, and `total_payroll` in a derived table in `FROM`, then join to `airport` to display `airport_code`, `city`, `emp_cnt`, `total_payroll`. Sort by `total_payroll` DESC, `airport_code` ASC.\n\n📋 **Source Table(s):** `airport, employee` (5 rows expected)",
    "taskRu": "В производной таблице посчитайте `emp_cnt` и `total_payroll` по `base_airport`, соедините с `airport` и выведите `airport_code`, `city`, `emp_cnt`, `total_payroll`. Сортировка: `total_payroll` DESC, `airport_code` ASC.\n\n📋 **Исходные таблицы:** `airport, employee` (ожидается строк: 5)",
    "task": "`FROM` ichida har bir `base_airport` uchun xodimlar soni (`emp_cnt`) va jami maosh fondini (`total_payroll`) hisoblab, uni `airport` jadvaliga JOIN qiling va `airport_code`, `city`, `emp_cnt`, `total_payroll` ustunlarini chiqaring (`total_payroll` DESC, `airport_code` ASC).\n\n📋 **Manba Jadval(lar):** `airport, employee` (5 qator kutilmoqda)"
  },
  {
    "id": 46,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • Derived Table in FROM",
    "tables": [
      "aircraft_type",
      "aircraft"
    ],
    "title": "FROM Ichidagi Derived Table #46",
    "titleEn": "Derived Table in FROM Clause (#46)",
    "titleRu": "Производная таблица в FROM #46",
    "hint": "`FROM (SELECT ... GROUP BY ...) x` ga albatta taxallus (`x`) bering va tashqida agregatlar o'rtachasi/maksimumini hisoblang.",
    "hintEn": "Always give an alias (`x`) to `FROM (SELECT ... GROUP BY ...) x` so outer clauses can reference its aggregated columns.",
    "hintRu": "Всегда задавайте псевдоним (`x`) производной таблице `FROM (SELECT ... GROUP BY ...) x`.",
    "expectedSql": "SELECT t.type_code, t.model, x.fleet_cnt FROM aircraft_type t JOIN (SELECT type_code, COUNT(*) AS fleet_cnt FROM aircraft WHERE status = 'ACTIVE' GROUP BY type_code) x ON t.type_code = x.type_code WHERE x.fleet_cnt >= 3 ORDER BY x.fleet_cnt DESC, t.type_code ASC",
    "taskUz": "Derived table yordamida `'ACTIVE'` samolyotlar sonini (`fleet_cnt`) `type_code` bo'yicha hisoblang, `aircraft_type` bilan bog'lang va kamida `3` ta faol samolyoti bor modellarning `type_code`, `model`, `fleet_cnt` ustunlarini chiqaring (`fleet_cnt` DESC, `type_code` ASC).\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft` (7 qator kutilmoqda)",
    "taskEn": "Count `'ACTIVE'` aircraft per `type_code` (`fleet_cnt`) in a derived table, join with `aircraft_type`, and show `type_code`, `model`, `fleet_cnt` where `fleet_cnt >= 3`. Sort by `fleet_cnt` DESC, `type_code` ASC.\n\n📋 **Source Table(s):** `aircraft_type, aircraft` (7 rows expected)",
    "taskRu": "Посчитайте число `'ACTIVE'` самолётов по `type_code` в производной таблице, соедините с `aircraft_type` и выведите модели с `fleet_cnt >= 3` (`fleet_cnt` DESC, `type_code` ASC).\n\n📋 **Исходные таблицы:** `aircraft_type, aircraft` (ожидается строк: 7)",
    "task": "Derived table yordamida `'ACTIVE'` samolyotlar sonini (`fleet_cnt`) `type_code` bo'yicha hisoblang, `aircraft_type` bilan bog'lang va kamida `3` ta faol samolyoti bor modellarning `type_code`, `model`, `fleet_cnt` ustunlarini chiqaring (`fleet_cnt` DESC, `type_code` ASC).\n\n📋 **Manba Jadval(lar):** `aircraft_type, aircraft` (7 qator kutilmoqda)"
  },
  {
    "id": 47,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • Derived Table in FROM",
    "tables": [
      "booking"
    ],
    "title": "FROM Ichidagi Derived Table #47",
    "titleEn": "Derived Table in FROM Clause (#47)",
    "titleRu": "Производная таблица в FROM #47",
    "hint": "`FROM (SELECT ... GROUP BY ...) x` ga albatta taxallus (`x`) bering va tashqida agregatlar o'rtachasi/maksimumini hisoblang.",
    "hintEn": "Always give an alias (`x`) to `FROM (SELECT ... GROUP BY ...) x` so outer clauses can reference its aggregated columns.",
    "hintRu": "Всегда задавайте псевдоним (`x`) производной таблице `FROM (SELECT ... GROUP BY ...) x`.",
    "expectedSql": "SELECT x.channel, x.booking_cnt, x.total_rev FROM (SELECT channel, COUNT(*) AS booking_cnt, SUM(total_amount) AS total_rev FROM booking WHERE status = 'CONFIRMED' GROUP BY channel) x WHERE x.total_rev > (SELECT AVG(total_amount) * 20 FROM booking WHERE status = 'CONFIRMED') ORDER BY x.total_rev DESC",
    "taskUz": "`FROM` ichidagi derived table da `'CONFIRMED'` buyurtmalar uchun har bir `channel` bo'yicha `booking_cnt` va `total_rev` ni hisoblang; faqat `total_rev` qiymati tasdiqlangan buyurtmalar o'rtacha summasidan `20` barobar katta kanallarni chiqaring (`total_rev` DESC).\n\n📋 **Manba Jadval(lar):** `booking` (4 qator kutilmoqda)",
    "taskEn": "In a derived table for `'CONFIRMED'` bookings, calculate `channel`, `booking_cnt`, and `total_rev`. Keep channels where `total_rev > 20 * AVG(total_amount)` of confirmed bookings. Sort by `total_rev` DESC.\n\n📋 **Source Table(s):** `booking` (4 rows expected)",
    "taskRu": "В производной таблице по `'CONFIRMED'` броням посчитайте `channel`, `booking_cnt`, `total_rev`. Оставьте каналы, где `total_rev` превышает среднюю подтверждённую бронь в 20 раз (`total_rev` DESC).\n\n📋 **Исходные таблицы:** `booking` (ожидается строк: 4)",
    "task": "`FROM` ichidagi derived table da `'CONFIRMED'` buyurtmalar uchun har bir `channel` bo'yicha `booking_cnt` va `total_rev` ni hisoblang; faqat `total_rev` qiymati tasdiqlangan buyurtmalar o'rtacha summasidan `20` barobar katta kanallarni chiqaring (`total_rev` DESC).\n\n📋 **Manba Jadval(lar):** `booking` (4 qator kutilmoqda)"
  },
  {
    "id": 48,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • Derived Table in FROM",
    "tables": [
      "maintenance_event"
    ],
    "title": "FROM Ichidagi Derived Table #48",
    "titleEn": "Derived Table in FROM Clause (#48)",
    "titleRu": "Производная таблица в FROM #48",
    "hint": "`FROM (SELECT ... GROUP BY ...) x` ga albatta taxallus (`x`) bering va tashqida agregatlar o'rtachasi/maksimumini hisoblang.",
    "hintEn": "Always give an alias (`x`) to `FROM (SELECT ... GROUP BY ...) x` so outer clauses can reference its aggregated columns.",
    "hintRu": "Всегда задавайте псевдоним (`x`) производной таблице `FROM (SELECT ... GROUP BY ...) x`.",
    "expectedSql": "SELECT x.event_type, x.ev_cnt, x.avg_cost FROM (SELECT event_type, COUNT(*) AS ev_cnt, ROUND(AVG(cost), 2) AS avg_cost FROM maintenance_event GROUP BY event_type) x WHERE x.avg_cost > (SELECT AVG(cost) FROM maintenance_event) ORDER BY x.avg_cost DESC",
    "taskUz": "Texnik xizmat turlari (`event_type`) bo'yicha `ev_cnt` va `avg_cost` (2 kasr) ni `FROM` derived table da topib, o'rtacha narxi barcha hodisalar o'rtachasidan yuqori turlarni chiqaring (`avg_cost` DESC).\n\n📋 **Manba Jadval(lar):** `maintenance_event` (3 qator kutilmoqda)",
    "taskEn": "Compute `event_type`, `ev_cnt`, and `avg_cost` (rounded to 2 decimals) in a derived table on `maintenance_event`, filtering where `avg_cost` exceeds the global average cost. Sort by `avg_cost` DESC.\n\n📋 **Source Table(s):** `maintenance_event` (3 rows expected)",
    "taskRu": "Вычислите `event_type`, `ev_cnt` и `avg_cost` (2 знака) в производной таблице по `maintenance_event`, оставив типы с ценой выше общей средней (`avg_cost` DESC).\n\n📋 **Исходные таблицы:** `maintenance_event` (ожидается строк: 3)",
    "task": "Texnik xizmat turlari (`event_type`) bo'yicha `ev_cnt` va `avg_cost` (2 kasr) ni `FROM` derived table da topib, o'rtacha narxi barcha hodisalar o'rtachasidan yuqori turlarni chiqaring (`avg_cost` DESC).\n\n📋 **Manba Jadval(lar):** `maintenance_event` (3 qator kutilmoqda)"
  },
  {
    "id": 49,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • Derived Table in FROM",
    "tables": [
      "aircraft",
      "maintenance_event"
    ],
    "title": "FROM Ichidagi Derived Table #49",
    "titleEn": "Derived Table in FROM Clause (#49)",
    "titleRu": "Производная таблица в FROM #49",
    "hint": "`FROM (SELECT ... GROUP BY ...) x` ga albatta taxallus (`x`) bering va tashqida agregatlar o'rtachasi/maksimumini hisoblang.",
    "hintEn": "Always give an alias (`x`) to `FROM (SELECT ... GROUP BY ...) x` so outer clauses can reference its aggregated columns.",
    "hintRu": "Всегда задавайте псевдоним (`x`) производной таблице `FROM (SELECT ... GROUP BY ...) x`.",
    "expectedSql": "SELECT a.aircraft_id, a.registration, x.maint_cnt, x.total_cost FROM aircraft a JOIN (SELECT aircraft_id, COUNT(*) AS maint_cnt, SUM(cost) AS total_cost FROM maintenance_event GROUP BY aircraft_id) x ON a.aircraft_id = x.aircraft_id WHERE x.total_cost > (SELECT AVG(y.total_cost) FROM (SELECT SUM(cost) AS total_cost FROM maintenance_event GROUP BY aircraft_id) y) ORDER BY x.total_cost DESC, a.aircraft_id ASC",
    "taskUz": "Har bir samolyotning jami texnik xizmat xarajati (`total_cost`) va hodisalar sonini (`maint_cnt`) derived table da hisoblang va faqat xarajati bitta samolyotga to'g'ri keladigan o'rtacha jami xarajatdan yuqori samolyotlarni chiqaring (`aircraft_id`, `registration`, `maint_cnt`, `total_cost`). Tartib: `total_cost` DESC, `aircraft_id` ASC.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event` (15 qator kutilmoqda)",
    "taskEn": "Compute per-aircraft `maint_cnt` and `total_cost` in a derived table, join with `aircraft`, and show aircraft whose `total_cost` exceeds the average per-aircraft total maintenance cost. Sort by `total_cost` DESC, `aircraft_id` ASC.\n\n📋 **Source Table(s):** `aircraft, maintenance_event` (15 rows expected)",
    "taskRu": "Посчитайте `maint_cnt` и `total_cost` по самолётам в производной таблице, соедините с `aircraft` и оставьте борты с `total_cost` выше среднего общего расхода на борт (`total_cost` DESC, `aircraft_id` ASC).\n\n📋 **Исходные таблицы:** `aircraft, maintenance_event` (ожидается строк: 15)",
    "task": "Har bir samolyotning jami texnik xizmat xarajati (`total_cost`) va hodisalar sonini (`maint_cnt`) derived table da hisoblang va faqat xarajati bitta samolyotga to'g'ri keladigan o'rtacha jami xarajatdan yuqori samolyotlarni chiqaring (`aircraft_id`, `registration`, `maint_cnt`, `total_cost`). Tartib: `total_cost` DESC, `aircraft_id` ASC.\n\n📋 **Manba Jadval(lar):** `aircraft, maintenance_event` (15 qator kutilmoqda)"
  },
  {
    "id": 50,
    "sector": 1,
    "difficulty": "Hard",
    "source": "W6 S1 • Derived Table in FROM",
    "tables": [
      "route"
    ],
    "title": "FROM Ichidagi Derived Table #50",
    "titleEn": "Derived Table in FROM Clause (#50)",
    "titleRu": "Производная таблица в FROM #50",
    "hint": "`FROM (SELECT ... GROUP BY ...) x` ga albatta taxallus (`x`) bering va tashqida agregatlar o'rtachasi/maksimumini hisoblang.",
    "hintEn": "Always give an alias (`x`) to `FROM (SELECT ... GROUP BY ...) x` so outer clauses can reference its aggregated columns.",
    "hintRu": "Всегда задавайте псевдоним (`x`) производной таблице `FROM (SELECT ... GROUP BY ...) x`.",
    "expectedSql": "SELECT x.origin_code, x.route_cnt, x.avg_dist FROM (SELECT origin_code, COUNT(*) AS route_cnt, ROUND(AVG(distance_km), 2) AS avg_dist FROM route GROUP BY origin_code) x WHERE x.route_cnt = (SELECT MAX(y.route_cnt) FROM (SELECT COUNT(*) AS route_cnt FROM route GROUP BY origin_code) y) ORDER BY x.origin_code ASC",
    "taskUz": "LIMIT ishlatmasdan eng ko'p uchib ketish yo'nalishlariga (`route_cnt`) ega boshlang'ich aeroport (`origin_code`, `route_cnt`, `avg_dist` — 2 kasr) ni `FROM` derived table orqali toping (`origin_code` ASC).\n\n📋 **Manba Jadval(lar):** `route` (3 qator kutilmoqda)",
    "taskEn": "Without `LIMIT`, find the `origin_code` with the maximum number of routes (`origin_code`, `route_cnt`, `avg_dist` rounded to 2 decimals) using derived tables in `FROM`. Sort by `origin_code` ASC.\n\n📋 **Source Table(s):** `route` (3 rows expected)",
    "taskRu": "Без `LIMIT` найдите `origin_code` с максимальным числом маршрутов (`origin_code`, `route_cnt`, `avg_dist`, 2 знака) через производные таблицы в `FROM`. Сортировка: `origin_code` ASC.\n\n📋 **Исходные таблицы:** `route` (ожидается строк: 3)",
    "task": "LIMIT ishlatmasdan eng ko'p uchib ketish yo'nalishlariga (`route_cnt`) ega boshlang'ich aeroport (`origin_code`, `route_cnt`, `avg_dist` — 2 kasr) ni `FROM` derived table orqali toping (`origin_code` ASC).\n\n📋 **Manba Jadval(lar):** `route` (3 qator kutilmoqda)"
  }
];
