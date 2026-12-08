--
-- PostgreSQL database dump
--

\restrict Rd3aowI3agwbqel5MT6XPFA0BOPzTTcnjAMfGQv8KajCCZzFdJGIa30XvBQ92cl

-- Dumped from database version 17.12 (Debian 17.12-1.pgdg13+1)
-- Dumped by pg_dump version 17.12 (Debian 17.12-1.pgdg13+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: dish_categories; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.dish_categories (id, parent_id, name) FROM stdin;
1	\N	Грузинская кухня
2	\N	Салаты
3	\N	Супы
4	\N	Напитки
5	\N	Пицца
6	\N	Бургеры
7	\N	Паста
8	\N	Десерты
9	\N	Завтраки
10	\N	Закуски
11	\N	Блюда на гриле
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.users (id, email, hash_password, is_admin) FROM stdin;
1	demo@woop.example	$2b$12$c8ylmT1Etq0OmyF.Eg0nSeTIrbHNPCgqkJsCb5ZCbQG2iyMbWfDJe	t
\.


--
-- Data for Name: restaurants; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.restaurants (id, owner_id, description, phone_number, address, created_at, name, lat, lon, is_visible, slug, image_url, logo_url) FROM stdin;
1	1	Тестовый ресторан 	+995 555 44 33	г.Batumi ул.Руставели 1	2026-12-07 20:06:58.709198+00	WooP	\N	\N	t	woop	https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/9e/52/c3/amo.jpg?h=800&s=1&w=1400	\N
3	1	Итальянская пицца и домашняя паста.	\N	г.Батуми ул.Руставели 15	2026-12-07 22:06:50.624926+00	Mamma Mia	\N	\N	t	demo-mamma-mia	https://images.squarespace-cdn.com/content/v1/571a7ba24c2f85fdec461141/1533931645014-1JPHU1VQ81BSEEJZRBAL/Credit_%2BNoah%2BFecks%2B1.jpg	\N
2	1	Сочные бургеры и хрустящие закуски.	\N	г.Батуми ул.Горгиладзе 25	2026-12-07 22:06:50.624926+00	Burger Point	\N	\N	t	demo-burger-point	https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=85&w=1200	\N
\.


--
-- Data for Name: dishes; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.dishes (id, name, description, image_url, is_active, restaurant_id, dish_category_id, ingredients, allergens) FROM stdin;
2	Хачапури по-аджарски	Традиционное грузинское хачапури в форме лодочки с сыром сулугуни, яичным желтком и сливочным маслом.	https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/acharuli_khachapuri.jpg	t	1	1	Пшеничная мука, сыр сулугуни, яйцо, сливочное масло, молоко, дрожжи, соль.	Глютен (пшеница), молоко, яйца.
3	Хинкали	Хинкали с мясом и ароматными специями.	https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/khinkali.jpg	t	1	1	Пшеничная мука, говядина, свинина, репчатый лук, кинза, чеснок, чёрный перец, соль, вода.	Глютен (пшеница).
4	Харчо	Наваристый грузинский суп с говядиной.	https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/kharcho_soup.jpg	t	1	3	Говядина, рис, грецкие орехи, томаты, лук, чеснок, соус ткемали, кинза, хмели-сунели.	Грецкие орехи.
5	Тархун	Освежающий грузинский лимонад.	https://images.gastronom.ru/KAsxN73DuXMCXIkuwhOzFiQfSRygGfdnbC_uAPlmopE/pr%3Aarticle-content-image/g%3Ace/rs%3Aauto%3A0%3A0%3A0/L2Ntcy9hbGwtaW1hZ2VzL2Y2NWE3ZmYxLTJjODAtNDgxYi05NWU2LWRlOGJiMDY4MDY5ZS5qcGVn.webp	t	1	4	Газированная вода, экстракт эстрагона, сахар, лимонная кислота.	В указанном составе не выявлены.
8	Картофель фри	Хрустящий золотистый картофель.	https://www.wisdomlib.org/uploads/recipes/frites-34265.jpg	t	2	10	Картофель, подсолнечное масло, морская соль.	В указанном составе не выявлены. Возможен перекрёстный контакт при жарке.
6	Классический чизбургер	Говяжья котлета, чеддер и фирменный соус.	https://www.knuspr.de/cdn-cgi/image/f%3Dauto%2Cfit%3Dcover%2Cg%3D0.5x0.5%2Cw%3D900%2Ch%3D900/https%3A/cdn.knuspr.de/images/meals/small/recipe_1145_1775812603877_classic-beef-cheeseburger_68db3e21.png	t	2	6	Пшеничная булочка с кунжутом, говяжья котлета, сыр чеддер, маринованные огурцы, лук, салат, кетчуп, майонез, горчица.	Глютен (пшеница), молоко, яйца, кунжут, горчица.
7	Двойной бургер	Две котлеты, двойной сыр и свежие овощи.	https://www.arise-app.com/images/dishes/ru/burger-s-dvojnoj-govadinoj-i-syrom-14ndgm.webp	t	2	6	Пшеничная булочка с кунжутом, две говяжьи котлеты, двойной чеддер, томаты, салат айсберг, маринованные огурцы, майонез, горчица.	Глютен (пшеница), молоко, яйца, кунжут, горчица.
9	Домашний лимонад	Лимонад с лимоном и свежей мятой.	https://i.12punto.com.tr/Archive/2026/7/9/200917855-yaz-sicaklarinda-serinleten-saglikli-icecek-secenekleri-slide-5-kapak.jpg	t	2	4	Лимон, лайм, свежая мята, сахарный сироп, газированная вода, лёд.	В указанном составе не выявлены.
10	Маргарита	Томатный соус, моцарелла и базилик.	https://d1yfn1dfres2va.cloudfront.net/013/72/2d/722d93a62122881db9a29483b3a4bddd_640m.jpg	t	3	5	Пшеничная мука, томаты, сыр моцарелла, свежий базилик, оливковое масло, дрожжи, соль.	Глютен (пшеница), молоко.
11	Пепперони	Пицца с моцареллой и пикантной салями.	https://menu.baythalab.com/storage/category/Iff8uW6mPMNrn0qGgw5j0UU1HRYwh0IGb1GRMJjM.jpg	t	3	5	Пшеничная мука, томатный соус, сыр моцарелла, колбаса пепперони, оливковое масло, дрожжи, орегано.	Глютен (пшеница), молоко.
12	Карбонара	Паста с беконом и сыром пармезан.	https://techfood.it/cdn/shop/articles/pasta-alla-carbonara-techfood_2048x.jpg?v=1678449509	t	3	7	Спагетти из твёрдых сортов пшеницы, бекон, яичные желтки, пармезан, чёрный перец, соль.	Глютен (пшеница), яйца, молоко.
13	Тирамису	Итальянский десерт с маскарпоне и кофе.	https://cdn.knuspr.de/images/meals/large/recipe_1580_1777286435933_authentic-italian-tiramisu_c0fb0d6e.jpg	t	3	8	Сыр маскарпоне, печенье савоярди, яйца, эспрессо, сахар, какао-порошок.	Глютен (пшеница), молоко, яйца.
14	Цезарь с курицей	Хрустящий романо, сочная курица, пармезан и фирменный соус.	https://radiotrek.rv.ua/uploads/media/47/7d/477da9f01e7e7229f84baceed6cfa732_orig.jpg	t	2	2	Куриное филе, салат романо, пармезан, пшеничные сухарики, яйца, анчоусы, горчица, чеснок, лимон.	Глютен, молоко, яйца, рыба, горчица.
15	Греческий салат	Свежие овощи с нежной фетой, оливками и ароматным оливковым маслом.	https://bella.cdnflexcatering.com/media/images/6980265cb499b_3af585376ccd21a43c3b596291304590.jpg	t	1	2	Томаты, огурцы, красный лук, сыр фета, оливки, орегано, оливковое масло.	Молоко.
16	Паста с песто	Итальянская паста с ароматным соусом из свежего базилика.	https://lh3.ggpht.com/p/AF1QipOrfuzqRKt68jnpCHyYuFlgwcnf9F2t58nywNnz%3Ds1024	t	3	7	Пенне из пшеничной муки, базилик, пармезан, кедровые орехи, чеснок, оливковое масло.	Глютен, молоко, кедровые орехи.
17	Спагетти болоньезе	Спагетти с насыщенным мясным соусом и тёртым пармезаном.	https://images.unsplash.com/photo-1600803907087-f56d462fd26b?auto=format&fit=crop&w=1000&q=85	t	3	7	Спагетти, говяжий фарш, томаты, морковь, лук, сельдерей, пармезан, оливковое масло.	Глютен, молоко, сельдерей.
18	Чизкейк Нью-Йорк	Классический сливочный чизкейк на хрустящей песочной основе.	https://cdn.gutekueche.de/media/recipe/83451/original-new-york-cheesecake.jpg	t	3	8	Сливочный сыр, пшеничное печенье, сливочное масло, яйца, сахар, ваниль, сливки.	Глютен, молоко, яйца.
19	Шоколадный брауни	Насыщенный шоколадный десерт с ванильным мороженым и ягодами.	https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/xhuayvyz/57774056/ubue_w500h500.jpg	t	2	8	Тёмный шоколад, сливочное масло, пшеничная мука, яйца, сахар, какао, сливки, ванильное мороженое, ягоды.	Глютен, молоко, яйца. Возможна соя в шоколаде.
20	Тост с авокадо и лососем	Поджаренный ремесленный хлеб со сливочным сыром, авокадо и лососем.	https://thewrightbrothers.co.uk/cdn/shop/articles/smoked-salmon-recipe_4c498ee9-02f6-4679-ab94-4da6b1b26380_1800x.jpg?v=1634631347	t	1	9	Пшеничный хлеб, авокадо, копчёный лосось, сливочный сыр, каперсы, укроп, лимон.	Глютен, рыба, молоко.
21	Панкейки с ягодами	Воздушные панкейки со свежими ягодами и кленовым сиропом.	https://cdn.yhangry.com/setmenus/images/0cLVIDX1LbsQrT7JROc8RCjH0PUZt7m7PDcP4df1.webp	t	1	9	Пшеничная мука, молоко, яйца, сливочное масло, сахар, клубника, голубика, кленовый сироп.	Глютен, молоко, яйца.
22	Курица на гриле	Сочное куриное филе с запечёнными овощами и сливочным соусом.	https://awjftp.blob.core.windows.net/awjcontents/catch22/rosemarygrilledchicken.webp	t	1	11	Куриное филе, картофель, брокколи, морковь, спаржа, оливковое масло, сливки, розмарин, лимон, чеснок.	Молоко.
23	Стейк рибай	Сочный стейк из мраморной говядины, приготовленный на открытом гриле.	https://townsquare.media/site/717/files/2021/08/attachment-rs16476_520423282.jpg?q=75&w=980	t	2	11	Говядина рибай, сливочное масло, розмарин, чеснок, морская соль, чёрный перец.	Молоко.
\.


--
-- Data for Name: dish_variants; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.dish_variants (id, label, value, unit, price, is_available, created_at, dish_id) FROM stdin;
1	Стандартный	350	g	450	t	2026-12-07 20:26:18.683974+00	2
2	Большой	550	g	650	t	2026-12-07 20:26:18.683974+00	2
3	Стандартный	300	g	390	t	2026-12-07 22:06:50.624926+00	3
4	Стандартный	350	g	350	t	2026-12-07 22:06:50.624926+00	4
5	Стандартный	500	ml	180	t	2026-12-07 22:06:50.624926+00	5
6	Стандартный	280	g	420	t	2026-12-07 22:06:50.624926+00	6
7	Стандартный	400	g	590	t	2026-12-07 22:06:50.624926+00	7
8	Стандартный	150	g	190	t	2026-12-07 22:06:50.624926+00	8
9	Стандартный	400	ml	220	t	2026-12-07 22:06:50.624926+00	9
10	Стандартный	30	cm	590	t	2026-12-07 22:06:50.624926+00	10
11	Стандартный	30	cm	690	t	2026-12-07 22:06:50.624926+00	11
12	Стандартный	320	g	490	t	2026-12-07 22:06:50.624926+00	12
13	Стандартный	180	g	320	t	2026-12-07 22:06:50.624926+00	13
14	Стандартный	280	g	390	t	2026-12-08 15:00:35.488245+00	14
15	Стандартный	250	g	350	t	2026-12-08 15:00:35.488245+00	15
16	Стандартный	320	g	490	t	2026-12-08 15:00:35.488245+00	16
17	Стандартный	350	g	550	t	2026-12-08 15:00:35.488245+00	17
18	Стандартный	170	g	320	t	2026-12-08 15:00:35.488245+00	18
19	Стандартный	180	g	290	t	2026-12-08 15:00:35.488245+00	19
20	Стандартный	240	g	490	t	2026-12-08 15:00:35.488245+00	20
21	Стандартный	280	g	350	t	2026-12-08 15:00:35.488245+00	21
22	Стандартный	350	g	490	t	2026-12-08 15:00:35.488245+00	22
23	Стандартный	300	g	1190	t	2026-12-08 15:00:35.488245+00	23
\.


--
-- Name: dish_categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.dish_categories_id_seq', 11, true);


--
-- Name: dish_variants_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.dish_variants_id_seq', 23, true);


--
-- Name: dishes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.dishes_id_seq', 23, true);


--
-- Name: restaurants_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.restaurants_id_seq', 3, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.users_id_seq', 1, true);


--
-- PostgreSQL database dump complete
--

\unrestrict Rd3aowI3agwbqel5MT6XPFA0BOPzTTcnjAMfGQv8KajCCZzFdJGIa30XvBQ92cl

