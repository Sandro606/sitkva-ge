import { fileURLToPath } from 'url';
import path from 'path';
import './../config/env.js';
import { connectDB } from '../config/db.js';
import { Story } from '../models/Story.model.js';

export const authenticWorks = [
  {
    title: 'დედა ენა (რჩეული საკითხავი)',
    authorName: 'იაკობ გოგებაშვილი',
    topic: 'საგანმანათლებლო',
    difficulty: 'დამწყები',
    publicationInfo: 'პირველი გამოცემა: 1876 წელი',
    sourceUrl: 'https://ka.wikisource.org/wiki/%E1%83%93%E1%83%94%E1%83%93%E1%83%90_%E1%83%94%E1%83%9C%E1%83%90',
    isPublicDomain: true,
    isCatalog: true,
    isPublic: true,
    content:
      'იაკობ გოგებაშვილის „დედა ენა“ ქართული საანბანო და საკითხავი წიგნია, რომელიც თაობებს ქართული წერა-კითხვისა და მშობლიური ენის სიყვარულს ასწავლის.',
  },
  {
    title: 'შვლის ნუკრის ნაამბობი',
    authorName: 'ვაჟა-ფშაველა',
    topic: 'მოთხრობა',
    difficulty: 'საშუალო',
    publicationInfo: 'გამოქვეყნდა: 1883 წელი',
    sourceUrl: 'https://ka.wikisource.org/wiki/%E1%83%A8%E1%83%95%E1%83%9A%E1%83%98%E1%83%A1_%E1%83%9C%E1%83%A3%E1%83%99%E1%83%A0%E1%83%98%E1%83%A1_%E1%83%9C%E1%83%90%E1%83%90%E1%83%9B%E1%83%91%E1%83%9D%E1%83%91%E1%83%98',
    isPublicDomain: true,
    isCatalog: true,
    isPublic: true,
    content:
      'ვაჟა-ფშაველას კლასიკური მოთხრობა პატარა შვლის ნუკრის თვალით დანახულ ბუნებაზე, სიკეთესა და ადამიანისა და გარემოს ურთიერთობაზე.',
  },
  {
    title: 'ხმელი წიფელი',
    authorName: 'ვაჟა-ფშაველა',
    topic: 'მოთხრობა',
    difficulty: 'საშუალო',
    publicationInfo: 'გამოქვეყნდა: 1888 წელი',
    sourceUrl: 'https://ka.wikisource.org/wiki/%E1%83%AE%E1%83%9B%E1%83%94%E1%83%9A%E1%83%98_%E1%83%AC%E1%83%98%E1%83%A4%E1%83%94%E1%83%9A%E1%83%98',
    isPublicDomain: true,
    isCatalog: true,
    isPublic: true,
    content:
      'ალეგორიული მოთხრობა მარტოხელა ხმელ წიფელზე, რომელიც ტყის ბინადრებს კვლავ აძლევს თავშესაფარსა და სითბოს.',
  },
  {
    title: 'კაცია-ადამიანი?!',
    authorName: 'ილია ჭავჭავაძე',
    topic: 'პროზა',
    difficulty: 'რთული',
    publicationInfo: 'გამოქვეყნდა: 1863 წელი',
    sourceUrl: 'https://ka.wikisource.org/wiki/%E1%83%99%E1%83%90%E1%83%AA%E1%83%98%E1%83%90-%E1%83%90%E1%83%93%E1%83%90%E1%83%9B%E1%83%98%E1%83%90%E1%83%9C%E1%83%98%3F!',
    isPublicDomain: true,
    isCatalog: true,
    isPublic: true,
    content:
      'ილია ჭავჭავაძის სატირული მოთხრობა ლუარსაბ თათქარიძის ცხოვრებაზე, რომელიც XIX საუკუნის საქართველოს სოციალურ ყოფას ასახავს.',
  },
  {
    title: 'ჩემი თავგადასავალი',
    authorName: 'აკაკი წერეთელი',
    topic: 'მემუარები',
    difficulty: 'საშუალო',
    publicationInfo: 'გამოქვეყნდა: 1894 წელი',
    sourceUrl: 'https://ka.wikisource.org/wiki/%E1%83%A9%E1%83%94%E1%83%9B%E1%83%98_%E1%83%97%E1%83%90%E1%83%95%E1%83%92%E1%83%90%E1%83%93%E1%83%90%E1%83%A1%E1%83%90%E1%83%95%E1%83%90%E1%83%9A%E1%83%98',
    isPublicDomain: true,
    isCatalog: true,
    isPublic: true,
    content:
      'აკაკი წერეთლის ავტობიოგრაფიული თხზულება ბავშვობის, სწავლისა და იმერეთის ყოფის შესახებ.',
  },
  {
    title: 'მე, ბებია, ილიკო და ილარიონი',
    authorName: 'ნოდარ დუმბაძე',
    topic: 'რომანი',
    difficulty: 'საშუალო',
    publicationInfo: 'პირველი გამოცემა: 1960 წელი',
    sourceUrl: 'https://ka.wikipedia.org/wiki/%E1%83%9B%E1%83%94,_%E1%83%91%E1%83%94%E1%83%91%E1%83%98%E1%83%90,_%E1%83%98%E1%83%9A%E1%83%98%E1%83%99%E1%83%9D_%E1%83%93%E1%83%90_%E1%83%98%E1%83%9A%E1%83%90%E1%83%A0%E1%83%98%E1%83%9D%E1%83%9C%E1%83%98',
    isPublicDomain: false,
    isCatalog: true,
    isPublic: true,
    content:
      'ნოდარ დუმბაძის იუმორითა და სითბოთი სავსე რომანი გურიის სოფელში მცხოვრები ზურიკელას, მისი ბებიის, ილიკოსა და ილარიონის შესახებ. სრული ტექსტის გასაცნობად იხილეთ ოფიციალური წყარო.',
  },
];

async function seed() {
  const connected = await connectDB();
  if (!connected) process.exit(1);
  for (const work of authenticWorks) {
    await Story.findOneAndUpdate(
      { title: work.title, isCatalog: true },
      { $set: work },
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded ${authenticWorks.length} authentic literary works.`);
  process.exit(0);
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  seed().catch((err) => {
    console.error('Seed failed:', err.message);
    process.exit(1);
  });
}
