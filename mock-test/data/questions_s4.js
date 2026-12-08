/**
 * WIUT 5BUIS009C MOCK TEST PREP — SECTOR 4 (151–200)
 */
(function (root) {
  const list = [
  {
    "id": 151,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "2-Jadvalli JOIN: Samolyot va Uning Modeli",
    "story": "Mock Q4 poydevori: PK-FK (`type_code`) orqali `aircraft` va `aircraft_type` jadvallarini bog'laymiz.",
    "taskUz": "`aircraft a` va `aircraft_type t` jadvallarini birlashtirib, `home_base = 'TAS'` samolyotlari uchun `a.registration`, `t.manufacturer`, `t.model` ustunlarini `a.registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT a.registration, t.manufacturer, t.model FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.home_base = 'TAS' ORDER BY a.registration",
    "hint": "`JOIN aircraft_type t ON t.type_code = a.type_code` yozing.",
    "tags": [
      "JOIN",
      "PK_FK",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT a.registration, t.manufacturer, t.model FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.home_base = 'TAS' ORDER BY a.registration"
    ],
    "task": "`aircraft a` va `aircraft_type t` jadvallarini birlashtirib, `home_base = 'TAS'` samolyotlari uchun `a.registration`, `t.manufacturer`, `t.model` ustunlarini `a.registration` bo'yicha chiqaring.",
    "explanation": "`JOIN aircraft_type t ON t.type_code = a.type_code` yozing."
  },
  {
    "id": 152,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "2-Jadvalli JOIN: Aeroport va Mamlakat Nomi",
    "story": "`airport` jadvalidagi `country_code` orqali mamlakat nomini (`country_name`) chiqaring.",
    "taskUz": "`airport a` va `country c` ni birlashtirib, `c.region = 'Central Asia'` aeroportlarining `a.airport_code`, `a.city`, `c.country_name` ustunlarini `a.airport_code` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `airport, country`",
    "expectedSql": "SELECT a.airport_code, a.city, c.country_name FROM airport a JOIN country c ON c.country_code = a.country_code WHERE c.region = 'Central Asia' ORDER BY a.airport_code",
    "hint": "`ON c.country_code = a.country_code` orqali bog'lang.",
    "tags": [
      "JOIN",
      "AIRPORT",
      "COUNTRY"
    ],
    "solutions": [
      "SELECT a.airport_code, a.city, c.country_name FROM airport a JOIN country c ON c.country_code = a.country_code WHERE c.region = 'Central Asia' ORDER BY a.airport_code"
    ],
    "task": "`airport a` va `country c` ni birlashtirib, `c.region = 'Central Asia'` aeroportlarining `a.airport_code`, `a.city`, `c.country_name` ustunlarini `a.airport_code` bo'yicha chiqaring.",
    "explanation": "`ON c.country_code = a.country_code` orqali bog'lang."
  },
  {
    "id": 153,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Range JOIN (Equi Bo'lmagan JOIN): Xodim va Salary Band",
    "story": "Eslatma (`skylink_create_postgres.sql` sharhidan): `salary_band` tenglik bilan emas, `BETWEEN low_salary AND high_salary` bilan ulanadi!",
    "taskUz": "`employee e JOIN salary_band s ON e.salary BETWEEN s.low_salary AND s.high_salary` yordamida `e.base_airport = 'TAS'` xodimlarining `e.last_name`, `e.salary`, `s.band_name` ustunlarini `e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "expectedSql": "SELECT e.last_name, e.salary, s.band_name FROM employee e JOIN salary_band s ON e.salary BETWEEN s.low_salary AND s.high_salary WHERE e.base_airport = 'TAS' ORDER BY e.salary DESC",
    "hint": "`ON e.salary BETWEEN s.low_salary AND s.high_salary` yozing.",
    "tags": [
      "NON_EQUI_JOIN",
      "SALARY_BAND",
      "W5"
    ],
    "solutions": [
      "SELECT e.last_name, e.salary, s.band_name FROM employee e JOIN salary_band s ON e.salary BETWEEN s.low_salary AND s.high_salary WHERE e.base_airport = 'TAS' ORDER BY e.salary DESC"
    ],
    "task": "`employee e JOIN salary_band s ON e.salary BETWEEN s.low_salary AND s.high_salary` yordamida `e.base_airport = 'TAS'` xodimlarining `e.last_name`, `e.salary`, `s.band_name` ustunlarini `e.salary DESC` chiqaring.",
    "explanation": "`ON e.salary BETWEEN s.low_salary AND s.high_salary` yozing."
  },
  {
    "id": 154,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Self-JOIN: Xodim va Uning Boshlig'i (manager_id)",
    "story": "`employee` jadvalini o'ziga o'zi (`e.manager_id = m.emp_id`) bog'lab, har bir xodimning rahbarini chiqaring.",
    "taskUz": "`e.job_title = 'ANALYST'` xodimlari uchun `e.first_name || ' ' || e.last_name AS analyst_name` va `m.first_name || ' ' || m.last_name AS manager_name` ustunlarini `e.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee`",
    "expectedSql": "SELECT e.first_name || ' ' || e.last_name AS analyst_name, m.first_name || ' ' || m.last_name AS manager_name FROM employee e JOIN employee m ON m.emp_id = e.manager_id WHERE e.job_title = 'ANALYST' ORDER BY e.last_name",
    "hint": "`JOIN employee m ON m.emp_id = e.manager_id` (ikki xil alias!).",
    "tags": [
      "SELF_JOIN",
      "EMPLOYEE",
      "W5"
    ],
    "solutions": [
      "SELECT e.first_name || ' ' || e.last_name AS analyst_name, m.first_name || ' ' || m.last_name AS manager_name FROM employee e JOIN employee m ON m.emp_id = e.manager_id WHERE e.job_title = 'ANALYST' ORDER BY e.last_name"
    ],
    "task": "`e.job_title = 'ANALYST'` xodimlari uchun `e.first_name || ' ' || e.last_name AS analyst_name` va `m.first_name || ' ' || m.last_name AS manager_name` ustunlarini `e.last_name` bo'yicha chiqaring.",
    "explanation": "`JOIN employee m ON m.emp_id = e.manager_id` (ikki xil alias!)."
  },
  {
    "id": 155,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Double JOIN: Yo'nalishning Boshlang'ich va Borish Shaharlari",
    "story": "Mock Q4 ning kaliti: `route` jadvalini `airport` ga 2 marta (`o` origin, `d` destination) ulash!",
    "taskUz": "`r.origin_code = 'TAS'` yo'nalishlari uchun `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km` ustunlarini `r.distance_km DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `route, airport`",
    "expectedSql": "SELECT o.city AS origin_city, d.city AS destination_city, r.distance_km FROM route r JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE r.origin_code = 'TAS' ORDER BY r.distance_km DESC",
    "hint": "`JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code`.",
    "tags": [
      "DOUBLE_JOIN",
      "ALIASES",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT o.city AS origin_city, d.city AS destination_city, r.distance_km FROM route r JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE r.origin_code = 'TAS' ORDER BY r.distance_km DESC"
    ],
    "task": "`r.origin_code = 'TAS'` yo'nalishlari uchun `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km` ustunlarini `r.distance_km DESC` chiqaring.",
    "explanation": "`JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code`."
  },
  {
    "id": 156,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Ta'mir Hodisasi + Samolyot + Muhandis (3-Jadvalli JOIN)",
    "story": "Muhandis bajargan ta'mirlashlarni samolyot raqami va muhandis ismi bilan ko'ramiz.",
    "taskUz": "`maintenance_event m` ni `aircraft a` va `employee e` bilan bog'lab (`m.engineer_id = e.emp_id`), `m.event_type = 'AOG'` va `m.cost > 55000` hodisalari uchun `m.event_id`, `a.registration`, `e.first_name || ' ' || e.last_name AS engineer`, `m.cost` ustunlarini `m.cost DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft, employee`",
    "expectedSql": "SELECT m.event_id, a.registration, e.first_name || ' ' || e.last_name AS engineer, m.cost FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id JOIN employee e ON e.emp_id = m.engineer_id WHERE m.event_type = 'AOG' AND m.cost > 55000 ORDER BY m.cost DESC",
    "hint": "Ikkita `JOIN` yozing: `aircraft a` va `employee e`.",
    "tags": [
      "JOIN_3",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT m.event_id, a.registration, e.first_name || ' ' || e.last_name AS engineer, m.cost FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id JOIN employee e ON e.emp_id = m.engineer_id WHERE m.event_type = 'AOG' AND m.cost > 55000 ORDER BY m.cost DESC"
    ],
    "task": "`maintenance_event m` ni `aircraft a` va `employee e` bilan bog'lab (`m.engineer_id = e.emp_id`), `m.event_type = 'AOG'` va `m.cost > 55000` hodisalari uchun `m.event_id`, `a.registration`, `e.first_name || ' ' || e.last_name AS engineer`, `m.cost` ustunlarini `m.cost DESC` chiqaring.",
    "explanation": "Ikkita `JOIN` yozing: `aircraft a` va `employee e`."
  },
  {
    "id": 157,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz + Yo'nalish + Samolyot (3-Jadvalli JOIN)",
    "story": "2025-yil aprel oyidagi `G-SKEB` samolyoti reyslari va yo'nalish masofasi.",
    "taskUz": "`flight f JOIN route r ... JOIN aircraft a ...` orqali `a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlar uchun `f.flight_no`, `r.origin_code`, `r.destination_code`, `r.distance_km` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, aircraft`",
    "expectedSql": "SELECT f.flight_no, r.origin_code, r.destination_code, r.distance_km FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure",
    "hint": "`flight` ni `route` va `aircraft` bilan bog'lang.",
    "tags": [
      "JOIN_3",
      "FLIGHT",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, r.origin_code, r.destination_code, r.distance_km FROM flight f JOIN route r ON r.route_id = f.route_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight f JOIN route r ... JOIN aircraft a ...` orqali `a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlar uchun `f.flight_no`, `r.origin_code`, `r.destination_code`, `r.distance_km` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`flight` ni `route` va `aircraft` bilan bog'lang."
  },
  {
    "id": 158,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz va Kapitan Ismi (flight -> employee)",
    "story": "`flight.captain_id` `employee.emp_id` ga bog'lanadi.",
    "taskUz": "`flight f JOIN employee c ON c.emp_id = f.captain_id` orqali `f.flight_no`, `c.first_name || ' ' || c.last_name AS captain`, `f.scheduled_departure` ustunlarini `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-03'` shartida `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, employee`",
    "expectedSql": "SELECT f.flight_no, c.first_name || ' ' || c.last_name AS captain, f.scheduled_departure FROM flight f JOIN employee c ON c.emp_id = f.captain_id WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-03' ORDER BY f.scheduled_departure",
    "hint": "`ON c.emp_id = f.captain_id` shartini yozing.",
    "tags": [
      "JOIN",
      "CAPTAIN",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, c.first_name || ' ' || c.last_name AS captain, f.scheduled_departure FROM flight f JOIN employee c ON c.emp_id = f.captain_id WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-03' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight f JOIN employee c ON c.emp_id = f.captain_id` orqali `f.flight_no`, `c.first_name || ' ' || c.last_name AS captain`, `f.scheduled_departure` ustunlarini `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-03'` shartida `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`ON c.emp_id = f.captain_id` shartini yozing."
  },
  {
    "id": 159,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Bron va Yo'lovchi (booking -> passenger)",
    "story": "Tasdiqlangan eng yirik 15 ta bron egasining ismi va davlat kodi kerak.",
    "taskUz": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` yordamida `b.status = 'CONFIRMED'` bronlarning `b.booking_ref`, `p.first_name || ' ' || p.last_name AS passenger`, `p.country_code`, `b.total_amount` ustunlarini `b.total_amount DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "expectedSql": "SELECT b.booking_ref, p.first_name || ' ' || p.last_name AS passenger, p.country_code, b.total_amount FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id WHERE b.status = 'CONFIRMED' ORDER BY b.total_amount DESC LIMIT 15",
    "hint": "`JOIN passenger p ON p.passenger_id = b.passenger_id`.",
    "tags": [
      "JOIN",
      "BOOKING",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT b.booking_ref, p.first_name || ' ' || p.last_name AS passenger, p.country_code, b.total_amount FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id WHERE b.status = 'CONFIRMED' ORDER BY b.total_amount DESC LIMIT 15"
    ],
    "task": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` yordamida `b.status = 'CONFIRMED'` bronlarning `b.booking_ref`, `p.first_name || ' ' || p.last_name AS passenger`, `p.country_code`, `b.total_amount` ustunlarini `b.total_amount DESC LIMIT 15` chiqaring.",
    "explanation": "`JOIN passenger p ON p.passenger_id = b.passenger_id`."
  },
  {
    "id": 160,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Chipta + Bron + Yo'lovchi (3-Jadvalli JOIN)",
    "story": "`BUSINESS` chiptasi olgan yo'lovchilarning ismi va bron kanali.",
    "taskUz": "`ticket t JOIN booking b ... JOIN passenger p ...` orqali `t.fare_class = 'BUSINESS'` chiptalarining `t.ticket_id`, `b.booking_ref`, `b.channel`, `p.last_name`, `t.price` ustunlarini `t.price DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket, booking, passenger`",
    "expectedSql": "SELECT t.ticket_id, b.booking_ref, b.channel, p.last_name, t.price FROM ticket t JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE t.fare_class = 'BUSINESS' ORDER BY t.price DESC LIMIT 15",
    "hint": "`ticket -> booking -> passenger` zanjirini tuzing.",
    "tags": [
      "JOIN_3",
      "TICKET"
    ],
    "solutions": [
      "SELECT t.ticket_id, b.booking_ref, b.channel, p.last_name, t.price FROM ticket t JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE t.fare_class = 'BUSINESS' ORDER BY t.price DESC LIMIT 15"
    ],
    "task": "`ticket t JOIN booking b ... JOIN passenger p ...` orqali `t.fare_class = 'BUSINESS'` chiptalarining `t.ticket_id`, `b.booking_ref`, `b.channel`, `p.last_name`, `t.price` ustunlarini `t.price DESC LIMIT 15` chiqaring.",
    "explanation": "`ticket -> booking -> passenger` zanjirini tuzing."
  },
  {
    "id": 161,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "4-Jadvalli JOIN: Parvoz, Yo'nalish va Ikkita Shahar",
    "story": "`flight` ni `route` ga va ikkita `airport` (`o`, `d`) ga ulaymiz.",
    "taskUz": "`f.status = 'CANCELLED'` bo'lgan parvozlar uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `f.scheduled_departure` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport`",
    "expectedSql": "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, f.scheduled_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE f.status = 'CANCELLED' ORDER BY f.scheduled_departure LIMIT 15",
    "hint": "`route` dan `airport o` va `airport d` ga ulaning.",
    "tags": [
      "JOIN_4",
      "DOUBLE_JOIN",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, f.scheduled_departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE f.status = 'CANCELLED' ORDER BY f.scheduled_departure LIMIT 15"
    ],
    "task": "`f.status = 'CANCELLED'` bo'lgan parvozlar uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `f.scheduled_departure` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.",
    "explanation": "`route` dan `airport o` va `airport d` ga ulaning."
  },
  {
    "id": 162,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Ekipaj Tayinlanishi: Parvoz va Xodim (crew_assignment)",
    "story": "Muayyan parvozlarga biriktirilgan ekipaj a'zolari ro'yxati.",
    "taskUz": "`crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id` orqali `ca.flight_id = 1` reysi ekipajining `e.first_name`, `e.last_name`, `ca.crew_role` ustunlarini `e.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee`",
    "expectedSql": "SELECT e.first_name, e.last_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id WHERE ca.flight_id = 1 ORDER BY e.last_name",
    "hint": "`ON e.emp_id = ca.emp_id`.",
    "tags": [
      "JOIN",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT e.first_name, e.last_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id WHERE ca.flight_id = 1 ORDER BY e.last_name"
    ],
    "task": "`crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id` orqali `ca.flight_id = 1` reysi ekipajining `e.first_name`, `e.last_name`, `ca.crew_role` ustunlarini `e.last_name` bo'yicha chiqaring.",
    "explanation": "`ON e.emp_id = ca.emp_id`."
  },
  {
    "id": 163,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Samolyot Bazasi Shahri va Davlati (3-Jadvalli JOIN)",
    "story": "Har bir `ACTIVE` samolyot qaysi shahar va qaysi mamlakatda joylashgan?",
    "taskUz": "`aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code` orqali `a.status = 'ACTIVE'` samolyotlarning `a.registration`, `ap.city`, `c.country_name` ustunlarini `a.registration` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, airport, country`",
    "expectedSql": "SELECT a.registration, ap.city, c.country_name FROM aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE a.status = 'ACTIVE' ORDER BY a.registration",
    "hint": "`aircraft -> airport -> country` zanjirini yozing.",
    "tags": [
      "JOIN_3",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT a.registration, ap.city, c.country_name FROM aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE a.status = 'ACTIVE' ORDER BY a.registration"
    ],
    "task": "`aircraft a JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code` orqali `a.status = 'ACTIVE'` samolyotlarning `a.registration`, `ap.city`, `c.country_name` ustunlarini `a.registration` bo'yicha chiqaring.",
    "explanation": "`aircraft -> airport -> country` zanjirini yozing."
  },
  {
    "id": 164,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz -> Samolyot -> Samolyot Turi (3-Jadvalli JOIN)",
    "story": "2025-yil 1-aprel parvozlarining aniq samolyot modeli (`t.model`).",
    "taskUz": "`flight f JOIN aircraft a ... JOIN aircraft_type t ...` orqali `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02'` parvozlari uchun `f.flight_no`, `a.registration`, `t.model` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, a.registration, t.model FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02' ORDER BY f.scheduled_departure",
    "hint": "`aircraft` orqali `aircraft_type` ga ulaning.",
    "tags": [
      "JOIN_3",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT f.flight_no, a.registration, t.model FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02' ORDER BY f.scheduled_departure"
    ],
    "task": "`flight f JOIN aircraft a ... JOIN aircraft_type t ...` orqali `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-02'` parvozlari uchun `f.flight_no`, `a.registration`, `t.model` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`aircraft` orqali `aircraft_type` ga ulaning."
  },
  {
    "id": 165,
    "sector": 4,
    "difficulty": "Sektor 4 • Oson",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Yo'lovchi + Mamlakat + Bron (3-Jadvalli JOIN)",
    "story": "`Middle East` mintaqasi yo'lovchilarining `CONFIRMED` bronlari.",
    "taskUz": "`booking b JOIN passenger p ... JOIN country c ...` yordamida `c.region = 'Middle East'` va `b.status = 'CONFIRMED'` bronlarning `b.booking_ref`, `p.last_name`, `c.country_name`, `b.total_amount` ustunlarini `b.total_amount DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger, country`",
    "expectedSql": "SELECT b.booking_ref, p.last_name, c.country_name, b.total_amount FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id JOIN country c ON c.country_code = p.country_code WHERE c.region = 'Middle East' AND b.status = 'CONFIRMED' ORDER BY b.total_amount DESC",
    "hint": "`booking -> passenger -> country` zanjiri.",
    "tags": [
      "JOIN_3",
      "PASSENGER"
    ],
    "solutions": [
      "SELECT b.booking_ref, p.last_name, c.country_name, b.total_amount FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id JOIN country c ON c.country_code = p.country_code WHERE c.region = 'Middle East' AND b.status = 'CONFIRMED' ORDER BY b.total_amount DESC"
    ],
    "task": "`booking b JOIN passenger p ... JOIN country c ...` yordamida `c.region = 'Middle East'` va `b.status = 'CONFIRMED'` bronlarning `b.booking_ref`, `p.last_name`, `c.country_name`, `b.total_amount` ustunlarini `b.total_amount DESC` chiqaring.",
    "explanation": "`booking -> passenger -> country` zanjiri."
  },
  {
    "id": 166,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "TO_CHAR Bilan Sana va Soat Formatlash ('DD/MM/YYYY HH24:MI')",
    "story": "Mock Q4 talabi: `scheduled_departure` ni `'DD/MM/YYYY HH24:MI'` ko'rinishiga keltiring.",
    "taskUz": "`a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlari uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure",
    "hint": "`TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI')` funksiyasini qo'llang.",
    "tags": [
      "TO_CHAR",
      "FORMAT",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlari uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI')` funksiyasini qo'llang."
  },
  {
    "id": 167,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "INTERVAL Ayirish: Check-in Yopilish Vaqti (- 35 minutes)",
    "story": "Mock Q4 qoidasi: Check-in uchishdan 35 daqiqa oldin yopiladi (`scheduled_departure - INTERVAL '35 minutes'`).",
    "taskUz": "`a.registration = 'G-SKEB'` va `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` parvozlari uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'HH24:MI') AS dep_time`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'HH24:MI') AS dep_time, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`f.scheduled_departure - INTERVAL '35 minutes'` ni `TO_CHAR(..., 'HH24:MI')` ichiga bering.",
    "tags": [
      "INTERVAL",
      "TO_CHAR",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'HH24:MI') AS dep_time, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'` va `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` parvozlari uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'HH24:MI') AS dep_time`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`f.scheduled_departure - INTERVAL '35 minutes'` ni `TO_CHAR(..., 'HH24:MI')` ichiga bering."
  },
  {
    "id": 168,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz Davomiyligini Daqiqalarda Hisoblash (EXTRACT EPOCH)",
    "story": "PostgreSQL da `timestamp - timestamp` natijasi `INTERVAL` bo'ladi. Uni soniyalarga o'tkazib 60 ga bo'lsak, butun daqiqalar chiqadi!",
    "taskUz": "`a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlari uchun `f.flight_no`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "SELECT f.flight_no, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure",
    "hint": "`ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)`.",
    "tags": [
      "EXTRACT_EPOCH",
      "ROUND",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` parvozlari uchun `f.flight_no`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60)`."
  },
  {
    "id": 169,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Bron Qilingan Sana va Soat Formatlash (booking)",
    "story": "`WEB` kanalidan qilingan tasdiqlangan bronlar vaqtini `'DD/MM/YYYY HH24:MI'` formatida chiqaring.",
    "taskUz": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` orqali `b.channel = 'WEB'` va `b.status = 'CONFIRMED'` bronlari uchun `b.booking_ref`, `p.last_name`, `TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time` ustunlarini `b.booked_at DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `booking, passenger`",
    "expectedSql": "SELECT b.booking_ref, p.last_name, TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id WHERE b.channel = 'WEB' AND b.status = 'CONFIRMED' ORDER BY b.booked_at DESC LIMIT 15",
    "hint": "`TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI')`.",
    "tags": [
      "TO_CHAR",
      "BOOKING"
    ],
    "solutions": [
      "SELECT b.booking_ref, p.last_name, TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time FROM booking b JOIN passenger p ON p.passenger_id = b.passenger_id WHERE b.channel = 'WEB' AND b.status = 'CONFIRMED' ORDER BY b.booked_at DESC LIMIT 15"
    ],
    "task": "`booking b JOIN passenger p ON p.passenger_id = b.passenger_id` orqali `b.channel = 'WEB'` va `b.status = 'CONFIRMED'` bronlari uchun `b.booking_ref`, `p.last_name`, `TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI') AS booked_time` ustunlarini `b.booked_at DESC LIMIT 15` chiqaring.",
    "explanation": "`TO_CHAR(b.booked_at, 'DD/MM/YYYY HH24:MI')`."
  },
  {
    "id": 170,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Qo'nishga 20 Daqiqa Qolgandagi Signal Vaqti (+ / - INTERVAL)",
    "story": "Yo'lovchilarga qo'nishdan 20 daqiqa oldin xabar beriladi (`scheduled_arrival - INTERVAL '20 minutes'`).",
    "taskUz": "`flight f JOIN aircraft a ...` orqali `a.registration = 'G-SKAA'` va `f.status = 'COMPLETED'` reyslarining `f.flight_no`, `TO_CHAR(f.scheduled_arrival, 'HH24:MI') AS arr_time`, `TO_CHAR(f.scheduled_arrival - INTERVAL '20 minutes', 'HH24:MI') AS cabin_prep` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_arrival, 'HH24:MI') AS arr_time, TO_CHAR(f.scheduled_arrival - INTERVAL '20 minutes', 'HH24:MI') AS cabin_prep FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKAA' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure LIMIT 15",
    "hint": "`f.scheduled_arrival - INTERVAL '20 minutes'` yozing.",
    "tags": [
      "INTERVAL",
      "TO_CHAR",
      "FLIGHT"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_arrival, 'HH24:MI') AS arr_time, TO_CHAR(f.scheduled_arrival - INTERVAL '20 minutes', 'HH24:MI') AS cabin_prep FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id WHERE a.registration = 'G-SKAA' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure LIMIT 15"
    ],
    "task": "`flight f JOIN aircraft a ...` orqali `a.registration = 'G-SKAA'` va `f.status = 'COMPLETED'` reyslarining `f.flight_no`, `TO_CHAR(f.scheduled_arrival, 'HH24:MI') AS arr_time`, `TO_CHAR(f.scheduled_arrival - INTERVAL '20 minutes', 'HH24:MI') AS cabin_prep` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.",
    "explanation": "`f.scheduled_arrival - INTERVAL '20 minutes'` yozing."
  },
  {
    "id": 171,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Haqiqiy Uchish Vaqti vs Rejadagi Uchish Vaqti (Delay Minutes)",
    "story": "Parvoz necha daqiqa kechikib uchganini `actual_departure - scheduled_departure` orqali topamiz.",
    "taskUz": "`flight f JOIN route r ...` orqali `r.origin_code = 'LHR'` va `f.status = 'COMPLETED'` reyslari uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` ustunlarini `delay_min DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route`",
    "expectedSql": "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'LHR' AND f.status = 'COMPLETED' ORDER BY delay_min DESC LIMIT 15",
    "hint": "`EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60`.",
    "tags": [
      "EXTRACT_EPOCH",
      "JOIN",
      "DELAY"
    ],
    "solutions": [
      "SELECT f.flight_no, r.destination_code, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f JOIN route r ON r.route_id = f.route_id WHERE r.origin_code = 'LHR' AND f.status = 'COMPLETED' ORDER BY delay_min DESC LIMIT 15"
    ],
    "task": "`flight f JOIN route r ...` orqali `r.origin_code = 'LHR'` va `f.status = 'COMPLETED'` reyslari uchun `f.flight_no`, `r.destination_code`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` ustunlarini `delay_min DESC LIMIT 15` chiqaring.",
    "explanation": "`EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60`."
  },
  {
    "id": 172,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "5-Jadvalli JOIN: Parvoz, Shaharlar va Samolyot Modeli",
    "story": "Endi 5 ta jadvalni (`flight`, `route`, `airport o`, `airport d`, `aircraft`, `aircraft_type`) bog'laymiz.",
    "taskUz": "`f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-05'` va `f.status = 'COMPLETED'` reyslar uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, t.model FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-05' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure",
    "hint": "Har bir JOIN zanjirida to'g'ri FK larni ulang (`route_id`, `origin_code`, `destination_code`, `aircraft_id`, `type_code`).",
    "tags": [
      "JOIN_6",
      "MULTI_JOIN",
      "MOCK_Q4"
    ],
    "solutions": [
      "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, t.model FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-05' AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure"
    ],
    "task": "`f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-05'` va `f.status = 'COMPLETED'` reyslar uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "Har bir JOIN zanjirida to'g'ri FK larni ulang (`route_id`, `origin_code`, `destination_code`, `aircraft_id`, `type_code`)."
  },
  {
    "id": 173,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Samolyot Yetkazilgan Sanani TO_CHAR Formatida Chiqarish",
    "story": "Har bir `B788` samolyoti va uning turini bog'lab, sanani `'DD/MM/YYYY'` formatida chiqaring.",
    "taskUz": "`aircraft a JOIN aircraft_type t ON t.type_code = a.type_code` orqali `a.type_code = 'B788'` samolyotlarning `a.registration`, `t.model`, `TO_CHAR(a.delivery_date, 'DD/MM/YYYY') AS delivered_on` ustunlarini `a.delivery_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT a.registration, t.model, TO_CHAR(a.delivery_date, 'DD/MM/YYYY') AS delivered_on FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.type_code = 'B788' ORDER BY a.delivery_date",
    "hint": "`TO_CHAR(a.delivery_date, 'DD/MM/YYYY')`.",
    "tags": [
      "TO_CHAR",
      "JOIN",
      "AIRCRAFT"
    ],
    "solutions": [
      "SELECT a.registration, t.model, TO_CHAR(a.delivery_date, 'DD/MM/YYYY') AS delivered_on FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.type_code = 'B788' ORDER BY a.delivery_date"
    ],
    "task": "`aircraft a JOIN aircraft_type t ON t.type_code = a.type_code` orqali `a.type_code = 'B788'` samolyotlarning `a.registration`, `t.model`, `TO_CHAR(a.delivery_date, 'DD/MM/YYYY') AS delivered_on` ustunlarini `a.delivery_date` bo'yicha chiqaring.",
    "explanation": "`TO_CHAR(a.delivery_date, 'DD/MM/YYYY')`."
  },
  {
    "id": 174,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Boshqaruvchisi va Baza Shahri Bilan Kapitanlar",
    "story": "Kapitan, uning bazasi joylashgan shahar (`airport`) va uning menejeri (`employee m`) ni bog'lang.",
    "taskUz": "`employee c JOIN airport ap ON ap.airport_code = c.base_airport JOIN employee m ON m.emp_id = c.manager_id` orqali `c.job_title = 'CAPTAIN'` larning `c.first_name || ' ' || c.last_name AS captain`, `ap.city AS hub_city`, `m.last_name AS manager_name` ustunlarini `c.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, airport`",
    "expectedSql": "SELECT c.first_name || ' ' || c.last_name AS captain, ap.city AS hub_city, m.last_name AS manager_name FROM employee c JOIN airport ap ON ap.airport_code = c.base_airport JOIN employee m ON m.emp_id = c.manager_id WHERE c.job_title = 'CAPTAIN' ORDER BY c.last_name",
    "hint": "Self-join + `airport` join birgalikda.",
    "tags": [
      "SELF_JOIN",
      "JOIN_3",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT c.first_name || ' ' || c.last_name AS captain, ap.city AS hub_city, m.last_name AS manager_name FROM employee c JOIN airport ap ON ap.airport_code = c.base_airport JOIN employee m ON m.emp_id = c.manager_id WHERE c.job_title = 'CAPTAIN' ORDER BY c.last_name"
    ],
    "task": "`employee c JOIN airport ap ON ap.airport_code = c.base_airport JOIN employee m ON m.emp_id = c.manager_id` orqali `c.job_title = 'CAPTAIN'` larning `c.first_name || ' ' || c.last_name AS captain`, `ap.city AS hub_city`, `m.last_name AS manager_name` ustunlarini `c.last_name` bo'yicha chiqaring.",
    "explanation": "Self-join + `airport` join birgalikda."
  },
  {
    "id": 175,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Ekipaj va Ularning Bazasi Shahri (crew -> employee -> airport)",
    "story": "3-reys (`flight_id = 3`) ekipaji a'zolari va ularning tayanch shahri.",
    "taskUz": "`crew_assignment ca JOIN employee e ... JOIN airport ap ...` orqali `ca.flight_id = 3` a'zolarining `e.first_name || ' ' || e.last_name AS crew_member`, `ca.crew_role`, `ap.city` ustunlarini `e.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee, airport`",
    "expectedSql": "SELECT e.first_name || ' ' || e.last_name AS crew_member, ca.crew_role, ap.city FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN airport ap ON ap.airport_code = e.base_airport WHERE ca.flight_id = 3 ORDER BY e.last_name",
    "hint": "`crew_assignment -> employee -> airport` zanjiri.",
    "tags": [
      "JOIN_3",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT e.first_name || ' ' || e.last_name AS crew_member, ca.crew_role, ap.city FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN airport ap ON ap.airport_code = e.base_airport WHERE ca.flight_id = 3 ORDER BY e.last_name"
    ],
    "task": "`crew_assignment ca JOIN employee e ... JOIN airport ap ...` orqali `ca.flight_id = 3` a'zolarining `e.first_name || ' ' || e.last_name AS crew_member`, `ca.crew_role`, `ap.city` ustunlarini `e.last_name` bo'yicha chiqaring.",
    "explanation": "`crew_assignment -> employee -> airport` zanjiri."
  },
  {
    "id": 176,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvozdan 2 Soat Oldingi Brifing Vaqti (INTERVAL '2 hours')",
    "story": "Kapitanlar uchishdan 2 soat oldin brifingga kirishi shart.",
    "taskUz": "`flight f JOIN employee c ... JOIN route r ...` orqali `f.status = 'COMPLETED'` va `r.origin_code = 'TAS'` reyslari uchun `f.flight_no`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure - INTERVAL '2 hours', 'DD/MM/YYYY HH24:MI') AS briefing_time` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, employee, route`",
    "expectedSql": "SELECT f.flight_no, c.last_name AS captain, TO_CHAR(f.scheduled_departure - INTERVAL '2 hours', 'DD/MM/YYYY HH24:MI') AS briefing_time FROM flight f JOIN employee c ON c.emp_id = f.captain_id JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND r.origin_code = 'TAS' ORDER BY f.scheduled_departure LIMIT 15",
    "hint": "`f.scheduled_departure - INTERVAL '2 hours'` ishlating.",
    "tags": [
      "INTERVAL",
      "TO_CHAR",
      "TAS"
    ],
    "solutions": [
      "SELECT f.flight_no, c.last_name AS captain, TO_CHAR(f.scheduled_departure - INTERVAL '2 hours', 'DD/MM/YYYY HH24:MI') AS briefing_time FROM flight f JOIN employee c ON c.emp_id = f.captain_id JOIN route r ON r.route_id = f.route_id WHERE f.status = 'COMPLETED' AND r.origin_code = 'TAS' ORDER BY f.scheduled_departure LIMIT 15"
    ],
    "task": "`flight f JOIN employee c ... JOIN route r ...` orqali `f.status = 'COMPLETED'` va `r.origin_code = 'TAS'` reyslari uchun `f.flight_no`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure - INTERVAL '2 hours', 'DD/MM/YYYY HH24:MI') AS briefing_time` ustunlarini `f.scheduled_departure LIMIT 15` chiqaring.",
    "explanation": "`f.scheduled_departure - INTERVAL '2 hours'` ishlating."
  },
  {
    "id": 177,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Samolyot Turining O'rindiqlari va Flot Ro'yxati (2-Jadval + WHERE)",
    "story": "`aircraft` va `aircraft_type` bog'lab, 250+ ekonom o'rindiqli `ACTIVE` samolyotlarni toping.",
    "taskUz": "`t.seats_economy >= 250 AND a.status = 'ACTIVE'` shartida `a.registration`, `t.model`, `t.seats_economy`, `a.home_base` ustunlarini `t.seats_economy DESC, a.registration` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type`",
    "expectedSql": "SELECT a.registration, t.model, t.seats_economy, a.home_base FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE t.seats_economy >= 250 AND a.status = 'ACTIVE' ORDER BY t.seats_economy DESC, a.registration",
    "hint": "`JOIN aircraft_type t ON t.type_code = a.type_code`.",
    "tags": [
      "JOIN",
      "AIRCRAFT",
      "AIRCRAFT_TYPE"
    ],
    "solutions": [
      "SELECT a.registration, t.model, t.seats_economy, a.home_base FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code WHERE t.seats_economy >= 250 AND a.status = 'ACTIVE' ORDER BY t.seats_economy DESC, a.registration"
    ],
    "task": "`t.seats_economy >= 250 AND a.status = 'ACTIVE'` shartida `a.registration`, `t.model`, `t.seats_economy`, `a.home_base` ustunlarini `t.seats_economy DESC, a.registration` chiqaring.",
    "explanation": "`JOIN aircraft_type t ON t.type_code = a.type_code`."
  },
  {
    "id": 178,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Chipta Narxi vs Yo'nalish Asosiy Narxi (ticket -> flight -> route)",
    "story": "Sotilgan chipta narxi (`t.price`) yo'nalish bazaviy narxi (`r.base_fare`) dan qancha farq qiladi?",
    "taskUz": "`ticket t JOIN flight f ... JOIN route r ...` orqali `t.fare_class = 'ECONOMY'` va `t.checked_in = TRUE` chiptalari uchun `t.ticket_id`, `r.origin_code`, `r.destination_code`, `t.price`, `r.base_fare`, `ROUND(t.price - r.base_fare, 2) AS diff` ustunlarini `t.ticket_id LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket, flight, route`",
    "expectedSql": "SELECT t.ticket_id, r.origin_code, r.destination_code, t.price, r.base_fare, ROUND(t.price - r.base_fare, 2) AS diff FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN route r ON r.route_id = f.route_id WHERE t.fare_class = 'ECONOMY' AND t.checked_in = TRUE ORDER BY t.ticket_id LIMIT 15",
    "hint": "`ticket -> flight -> route` zanjiri orqali ulaning.",
    "tags": [
      "JOIN_3",
      "TICKET",
      "ROUTE"
    ],
    "solutions": [
      "SELECT t.ticket_id, r.origin_code, r.destination_code, t.price, r.base_fare, ROUND(t.price - r.base_fare, 2) AS diff FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN route r ON r.route_id = f.route_id WHERE t.fare_class = 'ECONOMY' AND t.checked_in = TRUE ORDER BY t.ticket_id LIMIT 15"
    ],
    "task": "`ticket t JOIN flight f ... JOIN route r ...` orqali `t.fare_class = 'ECONOMY'` va `t.checked_in = TRUE` chiptalari uchun `t.ticket_id`, `r.origin_code`, `r.destination_code`, `t.price`, `r.base_fare`, `ROUND(t.price - r.base_fare, 2) AS diff` ustunlarini `t.ticket_id LIMIT 15` chiqaring.",
    "explanation": "`ticket -> flight -> route` zanjiri orqali ulaning."
  },
  {
    "id": 179,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "4-Jadvalli Ta'mir Hisoboti (Event -> Aircraft -> Type + Engineer)",
    "story": "2025-yil aprel oyida qaysi modeldagi samolyotlarga qaysi muhandislar xizmat ko'rsatdi?",
    "taskUz": "`maintenance_event m JOIN aircraft a ... JOIN aircraft_type t ... JOIN employee e ...` orqali `m.event_date >= DATE '2025-04-01' AND m.event_date < DATE '2025-05-01'` hodisalarining `a.registration`, `t.model`, `e.last_name AS engineer`, `TO_CHAR(m.event_date, 'DD/MM/YYYY') AS ev_date`, `m.cost` ustunlarini `m.event_date` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `maintenance_event, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT a.registration, t.model, e.last_name AS engineer, TO_CHAR(m.event_date, 'DD/MM/YYYY') AS ev_date, m.cost FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee e ON e.emp_id = m.engineer_id WHERE m.event_date >= DATE '2025-04-01' AND m.event_date < DATE '2025-05-01' ORDER BY m.event_date",
    "hint": "4 ta jadvalni `INNER JOIN` bilan ulang.",
    "tags": [
      "JOIN_4",
      "TO_CHAR",
      "MAINTENANCE"
    ],
    "solutions": [
      "SELECT a.registration, t.model, e.last_name AS engineer, TO_CHAR(m.event_date, 'DD/MM/YYYY') AS ev_date, m.cost FROM maintenance_event m JOIN aircraft a ON a.aircraft_id = m.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee e ON e.emp_id = m.engineer_id WHERE m.event_date >= DATE '2025-04-01' AND m.event_date < DATE '2025-05-01' ORDER BY m.event_date"
    ],
    "task": "`maintenance_event m JOIN aircraft a ... JOIN aircraft_type t ... JOIN employee e ...` orqali `m.event_date >= DATE '2025-04-01' AND m.event_date < DATE '2025-05-01'` hodisalarining `a.registration`, `t.model`, `e.last_name AS engineer`, `TO_CHAR(m.event_date, 'DD/MM/YYYY') AS ev_date`, `m.cost` ustunlarini `m.event_date` bo'yicha chiqaring.",
    "explanation": "4 ta jadvalni `INNER JOIN` bilan ulang."
  },
  {
    "id": 180,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Xodim Staji va Salary Band Birgalikda (Range JOIN + DATE)",
    "story": "Xodimning `salary_band` darajasi va `hire_date` formati.",
    "taskUz": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` orqali `sb.band_name = 'Band 4'` xodimlarining `e.first_name || ' ' || e.last_name AS staff`, `sb.band_name`, `TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired`, `e.salary` ustunlarini `e.salary DESC` chiqaring.\n\n📋 **Manba Jadval(lar):** `employee, salary_band`",
    "expectedSql": "SELECT e.first_name || ' ' || e.last_name AS staff, sb.band_name, TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired, e.salary FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary WHERE sb.band_name = 'Band 4' ORDER BY e.salary DESC",
    "hint": "`BETWEEN sb.low_salary AND sb.high_salary` + `TO_CHAR`.",
    "tags": [
      "NON_EQUI_JOIN",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT e.first_name || ' ' || e.last_name AS staff, sb.band_name, TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired, e.salary FROM employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary WHERE sb.band_name = 'Band 4' ORDER BY e.salary DESC"
    ],
    "task": "`employee e JOIN salary_band sb ON e.salary BETWEEN sb.low_salary AND sb.high_salary` orqali `sb.band_name = 'Band 4'` xodimlarining `e.first_name || ' ' || e.last_name AS staff`, `sb.band_name`, `TO_CHAR(e.hire_date, 'DD/MM/YYYY') AS hired`, `e.salary` ustunlarini `e.salary DESC` chiqaring.",
    "explanation": "`BETWEEN sb.low_salary AND sb.high_salary` + `TO_CHAR`."
  },
  {
    "id": 181,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Parvoz Yo'nalishining Shaharlararo Masofasi va Kechikishi (4-Jadval)",
    "story": "`flight -> route -> airport o, airport d` orqali yanvar oyidagi kechikish va masofani bog'laymiz.",
    "taskUz": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06'` reyslari uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport`",
    "expectedSql": "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, r.distance_km, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06' ORDER BY f.scheduled_departure",
    "hint": "Ikkita `airport` aliasidan (`o` va `d`) foydalaning.",
    "tags": [
      "JOIN_4",
      "EPOCH"
    ],
    "solutions": [
      "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, r.distance_km, ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06' ORDER BY f.scheduled_departure"
    ],
    "task": "`f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-06'` reyslari uchun `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `r.distance_km`, `ROUND(EXTRACT(EPOCH FROM (f.actual_departure - f.scheduled_departure)) / 60) AS delay_min` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "Ikkita `airport` aliasidan (`o` va `d`) foydalaning."
  },
  {
    "id": 182,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Chipta + Parvoz + Samolyot + Yo'lovchi (4-Jadvalli JOIN)",
    "story": "`G-SKEB` samolyoti parvozlariga chipta olgan yo'lovchilar ro'yxati.",
    "taskUz": "`ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id` orqali `a.registration = 'G-SKEB'` uchun `f.flight_no`, `p.first_name || ' ' || p.last_name AS passenger`, `t.fare_class`, `t.price` ustunlarini `f.flight_id, t.ticket_id` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `ticket, flight, aircraft, booking, passenger`",
    "expectedSql": "SELECT f.flight_no, p.first_name || ' ' || p.last_name AS passenger, t.fare_class, t.price FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE a.registration = 'G-SKEB' ORDER BY f.flight_id, t.ticket_id",
    "hint": "5 ta jadvalni `PK-FK` orqali bog'lang.",
    "tags": [
      "JOIN_5",
      "TICKET"
    ],
    "solutions": [
      "SELECT f.flight_no, p.first_name || ' ' || p.last_name AS passenger, t.fare_class, t.price FROM ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id WHERE a.registration = 'G-SKEB' ORDER BY f.flight_id, t.ticket_id"
    ],
    "task": "`ticket t JOIN flight f ON f.flight_id = t.flight_id JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN booking b ON b.booking_id = t.booking_id JOIN passenger p ON p.passenger_id = b.passenger_id` orqali `a.registration = 'G-SKEB'` uchun `f.flight_no`, `p.first_name || ' ' || p.last_name AS passenger`, `t.fare_class`, `t.price` ustunlarini `f.flight_id, t.ticket_id` bo'yicha chiqaring.",
    "explanation": "5 ta jadvalni `PK-FK` orqali bog'lang."
  },
  {
    "id": 183,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Ekipaj va Parvoz Shaharlari (crew -> flight -> route -> airport)",
    "story": "`flight_id = 2` parvozidagi ekipaj va parvoz shaharlari.",
    "taskUz": "`crew_assignment ca JOIN employee e ... JOIN flight f ... JOIN route r ... JOIN airport d ...` orqali `ca.flight_id = 2` uchun `f.flight_no`, `d.city AS destination_city`, `e.first_name || ' ' || e.last_name AS crew_name`, `ca.crew_role` ustunlarini `e.last_name` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `crew_assignment, employee, flight, route, airport`",
    "expectedSql": "SELECT f.flight_no, d.city AS destination_city, e.first_name || ' ' || e.last_name AS crew_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN flight f ON f.flight_id = ca.flight_id JOIN route r ON r.route_id = f.route_id JOIN airport d ON d.airport_code = r.destination_code WHERE ca.flight_id = 2 ORDER BY e.last_name",
    "hint": "`crew_assignment -> flight -> route -> airport` zanjiri.",
    "tags": [
      "JOIN_5",
      "CREW_ASSIGNMENT"
    ],
    "solutions": [
      "SELECT f.flight_no, d.city AS destination_city, e.first_name || ' ' || e.last_name AS crew_name, ca.crew_role FROM crew_assignment ca JOIN employee e ON e.emp_id = ca.emp_id JOIN flight f ON f.flight_id = ca.flight_id JOIN route r ON r.route_id = f.route_id JOIN airport d ON d.airport_code = r.destination_code WHERE ca.flight_id = 2 ORDER BY e.last_name"
    ],
    "task": "`crew_assignment ca JOIN employee e ... JOIN flight f ... JOIN route r ... JOIN airport d ...` orqali `ca.flight_id = 2` uchun `f.flight_no`, `d.city AS destination_city`, `e.first_name || ' ' || e.last_name AS crew_name`, `ca.crew_role` ustunlarini `e.last_name` bo'yicha chiqaring.",
    "explanation": "`crew_assignment -> flight -> route -> airport` zanjiri."
  },
  {
    "id": 184,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "TO_CHAR Bilan Haftaning Vaqti Va 15 Daqiqa Oldin Boarding",
    "story": "Boarding uchishdan 40 daqiqa oldin boshlanadi (`- INTERVAL '40 minutes'`).",
    "taskUz": "`flight f JOIN aircraft a ... JOIN employee c ...` orqali `a.registration = 'G-SKBC' OR a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` reyslaridan 10 tasini `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_departure - INTERVAL '40 minutes', 'HH24:MI') AS boarding`, `c.last_name AS captain` ustunlari bilan `f.scheduled_departure LIMIT 10` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '40 minutes', 'HH24:MI') AS boarding, c.last_name AS captain FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE (a.registration = 'G-SKBC' OR a.registration = 'G-SKEB') AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure LIMIT 10",
    "hint": "`(a.registration = ... OR ...)` qavs ichida yozing.",
    "tags": [
      "INTERVAL",
      "TO_CHAR",
      "JOIN_3"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '40 minutes', 'HH24:MI') AS boarding, c.last_name AS captain FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE (a.registration = 'G-SKBC' OR a.registration = 'G-SKEB') AND f.status = 'COMPLETED' ORDER BY f.scheduled_departure LIMIT 10"
    ],
    "task": "`flight f JOIN aircraft a ... JOIN employee c ...` orqali `a.registration = 'G-SKBC' OR a.registration = 'G-SKEB'` va `f.status = 'COMPLETED'` reyslaridan 10 tasini `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_departure - INTERVAL '40 minutes', 'HH24:MI') AS boarding`, `c.last_name AS captain` ustunlari bilan `f.scheduled_departure LIMIT 10` chiqaring.",
    "explanation": "`(a.registration = ... OR ...)` qavs ichida yozing."
  },
  {
    "id": 185,
    "sector": 4,
    "difficulty": "Sektor 4 • O'rta",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Aeroportlar va Ularning Mamlakatlari + Baza Samolyotlari",
    "story": "`aircraft -> airport -> country` va `aircraft_type` ni birgalikda ulab, 4 ta jadvalda hisobot chiqaring.",
    "taskUz": "`aircraft a JOIN aircraft_type t ... JOIN airport ap ... JOIN country c ...` orqali `c.region = 'Europe'` dagi samolyotlar uchun `a.registration`, `t.model`, `ap.city`, `c.country_name`, `TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered` ustunlarini `a.registration LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `aircraft, aircraft_type, airport, country`",
    "expectedSql": "SELECT a.registration, t.model, ap.city, c.country_name, TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE c.region = 'Europe' ORDER BY a.registration LIMIT 15",
    "hint": "`aircraft -> airport -> country` + `aircraft_type`.",
    "tags": [
      "JOIN_4",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT a.registration, t.model, ap.city, c.country_name, TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered FROM aircraft a JOIN aircraft_type t ON t.type_code = a.type_code JOIN airport ap ON ap.airport_code = a.home_base JOIN country c ON c.country_code = ap.country_code WHERE c.region = 'Europe' ORDER BY a.registration LIMIT 15"
    ],
    "task": "`aircraft a JOIN aircraft_type t ... JOIN airport ap ... JOIN country c ...` orqali `c.region = 'Europe'` dagi samolyotlar uchun `a.registration`, `t.model`, `ap.city`, `c.country_name`, `TO_CHAR(a.delivery_date, 'YYYY-MM-DD') AS delivered` ustunlarini `a.registration LIMIT 15` chiqaring.",
    "explanation": "`aircraft -> airport -> country` + `aircraft_type`."
  },
  {
    "id": 186,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #1: 'G-SKEB' Uchishlari (Aprel 1–5)",
    "story": "Mock Q4 ssenariysini dastlab 1–5 aprel oralig'ida barcha 6 ta jadvalni ulab bajaramiz.",
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-06'` uchun Mock Q4 ning barcha 8 ta ustunini (`flight_no`, `departure`, `check_in_closes`, `origin_city`, `destination_city`, `model`, `captain`, `block_minutes`) `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-06' ORDER BY f.scheduled_departure",
    "hint": "7 ta jadval (airport 2 marta: `o` va `d`) zanjirini to'liq yozing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "JOIN_6",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-06' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-06'` uchun Mock Q4 ning barcha 8 ta ustunini (`flight_no`, `departure`, `check_in_closes`, `origin_city`, `destination_city`, `model`, `captain`, `block_minutes`) `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "7 ta jadval (airport 2 marta: `o` va `d`) zanjirini to'liq yozing."
  },
  {
    "id": 187,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #2: 'G-SKEA' Uchishlari (Aprel 1–10)",
    "story": "Endi xuddi shu 6-jadvalli so'rovni `'G-SKEA'` samolyoti uchun tekshiramiz.",
    "taskUz": "`a.registration = 'G-SKEA'`, `f.status = 'COMPLETED'`, `2025-04-01` dan `2025-04-11` gacha bo'lgan reyslar uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "Faqat `a.registration = 'G-SKEA'` ga o'zgartiring.",
    "tags": [
      "MOCK_Q4_DRILL",
      "G-SKEA"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEA'`, `f.status = 'COMPLETED'`, `2025-04-01` dan `2025-04-11` gacha bo'lgan reyslar uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "Faqat `a.registration = 'G-SKEA'` ga o'zgartiring."
  },
  {
    "id": 188,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #3: 45 Daqiqalik Check-in Yopilish Vaqti",
    "story": "Xalqaro reyslarda check-in 45 daqiqa oldin yopiladi (`- INTERVAL '45 minutes'`).",
    "taskUz": "`a.registration = 'G-SKEB'`, `r.is_international = TRUE`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ustunlarini chiqaring (`check_in_closes` uchishdan 45 daqiqa oldin bo'lsin).\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '45 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND r.is_international = TRUE AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`INTERVAL '45 minutes'` va `r.is_international = TRUE` qo'shing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "INTERVAL"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '45 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND r.is_international = TRUE AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `r.is_international = TRUE`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ustunlarini chiqaring (`check_in_closes` uchishdan 45 daqiqa oldin bo'lsin).",
    "explanation": "`INTERVAL '45 minutes'` va `r.is_international = TRUE` qo'shing."
  },
  {
    "id": 189,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #4: LHR Dan Uchgan Yanvar Boshidagi Reyslar",
    "story": "2025-yil 1–3 yanvarda Londondan (`o.airport_code = 'LHR'`) uchgan `COMPLETED` parvozlar.",
    "taskUz": "`o.airport_code = 'LHR'`, `f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-04` reyslari uchun 6-jadvalli Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE o.airport_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-04' ORDER BY f.scheduled_departure",
    "hint": "`WHERE o.airport_code = 'LHR'` shartini qo'llang.",
    "tags": [
      "MOCK_Q4_DRILL",
      "LHR"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE o.airport_code = 'LHR' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-04' ORDER BY f.scheduled_departure"
    ],
    "task": "`o.airport_code = 'LHR'`, `f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-04` reyslari uchun 6-jadvalli Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`WHERE o.airport_code = 'LHR'` shartini qo'llang."
  },
  {
    "id": 190,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #5: Haqiqiy Uchish Davomiyligi (Actual Minutes)",
    "story": "Rejadagi emas, haqiqiy parvoz davomiyligini (`actual_arrival - actual_departure`) hisoblaymiz.",
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ustunlarini chiqaring, faqat oxirgi ustun `ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes` bo'lsin.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`actual_arrival - actual_departure` ayirmasini oling.",
    "tags": [
      "MOCK_Q4_DRILL",
      "ACTUAL_DURATION"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ustunlarini chiqaring, faqat oxirgi ustun `ROUND(EXTRACT(EPOCH FROM (f.actual_arrival - f.actual_departure)) / 60) AS actual_minutes` bo'lsin.",
    "explanation": "`actual_arrival - actual_departure` ayirmasini oling."
  },
  {
    "id": 191,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #6: Boeing Samolyotlarining Aprel 1–3 Parvozlari",
    "story": "`t.manufacturer = 'Boeing'` sharti bilan 6-jadvalli JOIN ni filtrlang.",
    "taskUz": "`t.manufacturer = 'Boeing'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-04` reyslari uchun `f.flight_no`, `a.registration`, `t.model`, `o.city AS origin_city`, `d.city AS destination_city`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, a.registration, t.model, o.city AS origin_city, d.city AS destination_city, c.last_name AS captain, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE t.manufacturer = 'Boeing' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-04' ORDER BY f.scheduled_departure",
    "hint": "`t.manufacturer = 'Boeing'` bilan filtrlang.",
    "tags": [
      "MOCK_Q4_DRILL",
      "BOEING"
    ],
    "solutions": [
      "SELECT f.flight_no, a.registration, t.model, o.city AS origin_city, d.city AS destination_city, c.last_name AS captain, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE t.manufacturer = 'Boeing' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-04' ORDER BY f.scheduled_departure"
    ],
    "task": "`t.manufacturer = 'Boeing'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-04` reyslari uchun `f.flight_no`, `a.registration`, `t.model`, `o.city AS origin_city`, `d.city AS destination_city`, `c.last_name AS captain`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`t.manufacturer = 'Boeing'` bilan filtrlang."
  },
  {
    "id": 192,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #7: Kapitan 'Amara Diallo' Reyslari",
    "story": "Ma'lum bir kapitan (`c.first_name = 'Amara' AND c.last_name = 'Diallo'`) boshqargan parvozlarni chiqaramiz.",
    "taskUz": "`c.first_name = 'Amara' AND c.last_name = 'Diallo'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslari uchun Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo'`.",
    "tags": [
      "MOCK_Q4_DRILL",
      "CAPTAIN"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`c.first_name = 'Amara' AND c.last_name = 'Diallo'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslari uchun Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`WHERE c.first_name = 'Amara' AND c.last_name = 'Diallo'`."
  },
  {
    "id": 193,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #8: Davlat Nomlari Bilan (8-Jadvalli JOIN!)",
    "story": "`airport o` va `airport d` orqali `country co` va `country cd` jadvallariga ham ulaning!",
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun `f.flight_no`, `co.country_name AS origin_country`, `cd.country_name AS dest_country`, `t.model`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, country, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, co.country_name AS origin_country, cd.country_name AS dest_country, t.model, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN country co ON co.country_code = o.country_code JOIN airport d ON d.airport_code = r.destination_code JOIN country cd ON cd.country_code = d.country_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`airport o -> country co` va `airport d -> country cd` deb ikki marta ulang.",
    "tags": [
      "MOCK_Q4_DRILL",
      "JOIN_8"
    ],
    "solutions": [
      "SELECT f.flight_no, co.country_name AS origin_country, cd.country_name AS dest_country, t.model, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN country co ON co.country_code = o.country_code JOIN airport d ON d.airport_code = r.destination_code JOIN country cd ON cd.country_code = d.country_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun `f.flight_no`, `co.country_name AS origin_country`, `cd.country_name AS dest_country`, `t.model`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`airport o -> country co` va `airport d -> country cd` deb ikki marta ulang."
  },
  {
    "id": 194,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #9: Toshkent (TAS) Bazasiga Keluvchi/Ketuvchi Reyslar",
    "story": "`r.origin_code = 'TAS' OR r.destination_code = 'TAS'` bo'lgan Aprel 1–10 parvozlari (`G-SKEB` siz ham!).",
    "taskUz": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE (r.origin_code = 'TAS' OR r.destination_code = 'TAS') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')` qavs ichida bo'lishi shart!",
    "tags": [
      "MOCK_Q4_DRILL",
      "TAS"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE (r.origin_code = 'TAS' OR r.destination_code = 'TAS') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`(r.origin_code = 'TAS' OR r.destination_code = 'TAS')` qavs ichida bo'lishi shart!"
  },
  {
    "id": 195,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #10: Ro'yxatdan O'tishdan Qo'nishgacha Vaqt",
    "story": "Yo'lovchi aeroportga check-in yopilishida kelib, qo'nguncha sarflaydigan umumiy vaqt (`block_minutes + 35`).",
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslarida `f.flight_no`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - (f.scheduled_departure - INTERVAL '35 minutes'))) / 60) AS total_journey_min` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, aircraft, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - (f.scheduled_departure - INTERVAL '35 minutes'))) / 60) AS total_journey_min FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`INTERVAL '35 minutes'` ayirilgan vaqtdan farqni hisoblang.",
    "tags": [
      "MOCK_Q4_DRILL",
      "INTERVAL",
      "EPOCH"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - (f.scheduled_departure - INTERVAL '35 minutes'))) / 60) AS total_journey_min FROM flight f JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslarida `f.flight_no`, `TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - (f.scheduled_departure - INTERVAL '35 minutes'))) / 60) AS total_journey_min` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`INTERVAL '35 minutes'` ayirilgan vaqtdan farqni hisoblang."
  },
  {
    "id": 196,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #11: G-SKAA + Aprel 1–10 Reyslar",
    "story": "`'G-SKAA'` samolyoti ham Aprel boshida parvoz qilganmi? 6 ta jadvalda tekshiring.",
    "taskUz": "`a.registration = 'G-SKAA'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKAA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`a.registration = 'G-SKAA'` yozing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "G-SKAA"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKAA' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKAA'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun Mock Q4 ning 8 ta ustunini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`a.registration = 'G-SKAA'` yozing."
  },
  {
    "id": 197,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #12: 3 Soatdan Uzoq Parvozlar (block_minutes > 180)",
    "story": "180 daqiqadan uzoq davom etadigan Yanvar 1–10 reyslarini ajratib oling.",
    "taskUz": "`f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-11` va `EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180` shartida `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` ustunlarini `block_minutes DESC LIMIT 15` chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type`",
    "expectedSql": "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, t.model, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-11' AND EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180 ORDER BY block_minutes DESC LIMIT 15",
    "hint": "`WHERE` ichida `EXTRACT(EPOCH FROM ...) / 60 > 180` shartini yozing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "EPOCH"
    ],
    "solutions": [
      "SELECT f.flight_no, o.city AS origin_city, d.city AS destination_city, t.model, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code WHERE f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-01-01' AND f.scheduled_departure < DATE '2025-01-11' AND EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180 ORDER BY block_minutes DESC LIMIT 15"
    ],
    "task": "`f.status = 'COMPLETED'`, `2025-01-01`..`2025-01-11` va `EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60 > 180` shartida `f.flight_no`, `o.city AS origin_city`, `d.city AS destination_city`, `t.model`, `ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes` ustunlarini `block_minutes DESC LIMIT 15` chiqaring.",
    "explanation": "`WHERE` ichida `EXTRACT(EPOCH FROM ...) / 60 > 180` shartini yozing."
  },
  {
    "id": 198,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #13: Formatlangan Qo'nish Vaqti Bilan",
    "story": "Jo'nash vaqti bilan birga rejalashtirilgan qo'nish vaqtini (`TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI')`) ham qo'shing.",
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival`, `o.city AS origin_city`, `d.city AS destination_city`, `c.first_name || ' ' || c.last_name AS captain` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival, o.city AS origin_city, d.city AS destination_city, c.first_name || ' ' || c.last_name AS captain FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI')` qo'shing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "TO_CHAR"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival, o.city AS origin_city, d.city AS destination_city, c.first_name || ' ' || c.last_name AS captain FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` uchun `f.flight_no`, `TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure`, `TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI') AS arrival`, `o.city AS origin_city`, `d.city AS destination_city`, `c.first_name || ' ' || c.last_name AS captain` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`TO_CHAR(f.scheduled_arrival, 'DD/MM/YYYY HH24:MI')` qo'shing."
  },
  {
    "id": 199,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Tayyorgarlik #14: Yevropa Yo'nalishlari Uchun 6-Jadvalli Hisobot",
    "story": "Barcha `flight -> route -> airport (o,d) -> aircraft -> aircraft_type -> employee` zanjirini Yevropa kelish shaharlari (`d.country_code IN ('FR','DE','IT','ES')`) uchun bajaring.",
    "taskUz": "`a.registration = 'G-SKEB'`, `d.country_code IN ('FR','DE','IT','ES')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslarining Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND d.country_code IN ('FR','DE','IT','ES') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`d.country_code IN ('FR','DE','IT','ES')` shartini qo'shing.",
    "tags": [
      "MOCK_Q4_DRILL",
      "EUROPE"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND d.country_code IN ('FR','DE','IT','ES') AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `d.country_code IN ('FR','DE','IT','ES')`, `f.status = 'COMPLETED'`, `2025-04-01`..`2025-04-11` reyslarining Mock Q4 ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`d.country_code IN ('FR','DE','IT','ES')` shartini qo'shing."
  },
  {
    "id": 200,
    "sector": 4,
    "difficulty": "Sektor 4 • Mock Darajasi",
    "source": "Mock Q4 Prep • W5 Joins/Formatting",
    "title": "Mock Q4 Yakuniy Boss #15: Rasmiy Mock Q4 Rehearsal ('G-SKEB')",
    "story": "Haqiqiy 12 ballik Mock Q4! 6 ta jadvalni (airport 2 marta!) ulab, `'G-SKEB'` ning 1–10 aprel 2025 COMPLETED parvozlarini chiqaring.",
    "taskUz": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` uchun `f.flight_no`, `departure` (`DD/MM/YYYY HH24:MI`), `check_in_closes` (`-35 min`, `HH24:MI`), `origin_city`, `destination_city`, `t.model`, `captain`, `block_minutes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.\n\n📋 **Manba Jadval(lar):** `flight, route, airport, aircraft, aircraft_type, employee`",
    "expectedSql": "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure",
    "hint": "`JOIN employee c ON c.emp_id = f.captain_id` ham rostered bo'lmagan (NULL) reyslarni chiqarib tashlaydi!",
    "tags": [
      "MOCK_Q4_FINAL",
      "BOSS"
    ],
    "solutions": [
      "SELECT f.flight_no, TO_CHAR(f.scheduled_departure, 'DD/MM/YYYY HH24:MI') AS departure, TO_CHAR(f.scheduled_departure - INTERVAL '35 minutes', 'HH24:MI') AS check_in_closes, o.city AS origin_city, d.city AS destination_city, t.model, c.first_name || ' ' || c.last_name AS captain, ROUND(EXTRACT(EPOCH FROM (f.scheduled_arrival - f.scheduled_departure)) / 60) AS block_minutes FROM flight f JOIN route r ON r.route_id = f.route_id JOIN airport o ON o.airport_code = r.origin_code JOIN airport d ON d.airport_code = r.destination_code JOIN aircraft a ON a.aircraft_id = f.aircraft_id JOIN aircraft_type t ON t.type_code = a.type_code JOIN employee c ON c.emp_id = f.captain_id WHERE a.registration = 'G-SKEB' AND f.status = 'COMPLETED' AND f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11' ORDER BY f.scheduled_departure"
    ],
    "task": "`a.registration = 'G-SKEB'`, `f.status = 'COMPLETED'`, `f.scheduled_departure >= DATE '2025-04-01' AND f.scheduled_departure < DATE '2025-04-11'` uchun `f.flight_no`, `departure` (`DD/MM/YYYY HH24:MI`), `check_in_closes` (`-35 min`, `HH24:MI`), `origin_city`, `destination_city`, `t.model`, `captain`, `block_minutes` ustunlarini `f.scheduled_departure` bo'yicha chiqaring.",
    "explanation": "`JOIN employee c ON c.emp_id = f.captain_id` ham rostered bo'lmagan (NULL) reyslarni chiqarib tashlaydi!"
  }
];
  root.QUESTIONS_S4 = list;
  if (typeof module === 'object' && module.exports) {
    module.exports = list;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
