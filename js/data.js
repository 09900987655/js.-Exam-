// Meal data
const mealsData = [
    {
        id: 1,
        name: "Corba",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/utqnjv1763598650-1.jpg",
        category: "Side",
        area: "Turkish",
        instructions: [
            "Caramelize the chicken with olive oil then add a maggi cube and boil it for around 30 minutes.",
            "In another pot, add all the veggies and caramelize them till they are soft.",
            "Once everything is done, add the rice, raisins & spices to the veggies and add 2 and a half cups of water for the rice to cook.",
            "Once the rice is done put everything in the oven."
        ]
    },
    {
        id: 2,
        name: "Burek",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/kgfh3q1763075438-2.jpg",
        category: "Side",
        area: "Croatian"
    },
    {
        id: 3,
        name: "Sushi",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/xd9aj21740432378-3.jpg",
        category: "Seafood",
        area: "Japanese"
    },
    {
        id: 4,
        name: "Beef Banh Mi Bowls",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/g046bb1663960946-4.jpg",
        category: "Beef",
        area: "Vietnamese"
    },
    {
        id: 5,
        name: "Chicken Couscous",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/5sgsob1763196284-5.jpg",
        category: "Chicken",
        area: "Moroccan"
    },
    {
        id: 6,
        name: "Ayam Percik",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/tkxquw1628771028-6.jpg",
        category: "Chicken",
        area: "Malaysian"
    },
    {
        id: 7,
        name: "Beef and Mustard Pie",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/58oia61564916529-7.jpg",
        category: "Beef",
        area: "British"
    },
    {
        id: 8,
        name: "Beef and Oyster pie",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/mlchx21564916997-8.jpg",
        category: "Beef",
        area: "British"
    },
    {
        id: 9,
        name: "Blackberry Fool",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/76nffj1763593933-9.jpg",
        category: "Dessert",
        area: "British"
    },
    {
        id: 10,
        name: "Beef Bourguignon",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/n3xxd91598732796-10.jpg",
        category: "Beef",
        area: "French"
    },
    {
        id: 11,
        name: "Beef Brisket Pot Roast",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/4pqimk1683207418-11.jpg",
        category: "Beef",
        area: "American"
    },
    {
        id: 12,
        name: "Beef Dumpling Stew",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/9bl20p1763248192-12.jpg",
        category: "Beef",
        area: "British"
    },
    {
        id: 13,
        name: "Beef Lo Mein",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/849jd81763075251-13.jpg",
        category: "Beef",
        area: "Chinese"
    },
    {
        id: 14,
        name: "Beef Sunday Roast",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/1525876468-14.jpg",
        category: "Beef",
        area: "British"
    },
    {
        id: 15,
        name: "Beef Wellington",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/1bsv1q1560459826-15.jpg",
        category: "Beef",
        area: "British"
    },
    {
        id: 16,
        name: "Bitterballen",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/urzj1d1587670726-16.jpg",
        category: "Beef",
        area: "Dutch"
    },
    {
        id: 17,
        name: "Bread and Butter Pudding",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/wtsvxx1511296896-17.jpg",
        category: "Dessert",
        area: "British"
    },
    {
        id: 18,
        name: "Budino Di Ricotta",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/txsupu1511815755-18.jpg",
        category: "Dessert",
        area: "Italian"
    },
    {
        id: 19,
        name: "Carrot Cake",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/wuxrtu1483564410-19.jpg",
        category: "Dessert",
        area: "British"
    },
    {
        id: 20,
        name: "Chicken Alfredo Primavera",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/4er7mj1598733193-20.jpg",
        category: "Chicken",
        area: "Italian"
    },
    {
        id: 21,
        name: "Chicken Basquaise",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/uuyrrx1487327597-21.jpg",
        category: "Chicken",
        area: "French"
    },
    {
        id: 22,
        name: "Chicken Congee",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/nxnny61763250596-22.jpg",
        category: "Chicken",
        area: "Chinese"
    },
    {
        id: 23,
        name: "Chicken Fajita Mac and Cheese",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/sxysrt1468240488-23.jpg",
        category: "Chicken",
        area: "American"
    },
    {
        id: 24,
        name: "Chicken Ham and Leek Pie",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/ctg8jd1585563097-24.jpg",
        category: "Chicken",
        area: "British"
    },
    {
        id: 25,
        name: "Chicken Karaage",
        image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8e98df2c-119e-4fd8-a6b2-29a05c12ce0c-routeegy-github-io/assets/images/kcv6hj1598733479-25.jpg",
        category: "Chicken",
        area: "Japanese"
    }
];

// Categories
const categories = [
    'Beef', 'Chicken', 'Dessert', 'Lamb', 'Miscellaneous', 'Pasta',
    'Pork', 'Seafood', 'Side', 'Starter', 'Vegan', 'Vegetarian'
];

// Areas
const areas = [
    'American', 'British', 'Canadian', 'Chinese', 'Croatian', 'Dutch',
    'Egyptian', 'French', 'Greek', 'Indian', 'Irish', 'Italian',
    'Jamaican', 'Japanese', 'Kenyan', 'Malaysian', 'Mexican', 'Moroccan',
    'Polish', 'Portuguese', 'Russian', 'Spanish', 'Thai', 'Tunisian',
    'Turkish', 'Vietnamese'
];

// Ingredients
const ingredients = [
    'Chicken', 'Salmon', 'Beef', 'Pork', 'Avocado', 'Apple Cider Vinegar',
    'Asparagus', 'Aubergine', 'Baby Plum Tomatoes', 'Bacon', 'Baking Powder',
    'Balsamic Vinegar', 'Basil', 'Basil Leaves', 'Basmati Rice', 'Bay Leaf',
    'Bay Leaves', 'Beef Brisket', 'Beef Fillet', 'Beef Gravy', 'Beef Stock',
    'Bicarbonate Of Soda', 'Biryani Masala', 'Black Pepper', 'Black Treacle',
    'Boiling Water', 'Bramley Apples', 'Brandy', 'Bread', 'Breadcrumbs'
];
