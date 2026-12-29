import { fileURLToPath } from 'url';
import path from 'path';
import '../config/env.js';
import { connectDB } from '../config/db.js';
import { Vocabulary } from '../models/Vocabulary.model.js';
import { User } from '../models/User.model.js';

export const dictionaryWords = [
  // 1. ბუნება (13)
  { word: 'მწვერვალი', category: 'ბუნება', definition: 'მთის ყველაზე მაღალი წერტილი.', synonyms: ['კენწერო', 'თხემი'], exampleSentence: 'ალპინისტებმა მზის ამოსვლისას მწვერვალს მიაღწიეს.' },
  { word: 'ნაკადული', category: 'ბუნება', definition: 'მცირე ზომის გამდინარე წყალი.', synonyms: ['რუ', 'წყარო'], exampleSentence: 'ტყეში გამჭვირვალე ნაკადული მიედინებოდა.' },
  { word: 'ცისარტყელა', category: 'ბუნება', definition: 'წვიმის შემდეგ ცაზე გამოჩენილი შვიდფერი რკალი.', synonyms: ['ცის სარტყელი'], exampleSentence: 'წვიმის შემდეგ ცაზე ლამაზი ცისარტყელა გადაიჭიმა.' },
  { word: 'ქარიშხალი', category: 'ბუნება', definition: 'ძლიერი და მძვინვარე ქარი.', synonyms: ['გრიგალი', 'შტორმი'], exampleSentence: 'ზღვაზე ძლიერი ქარიშხალი ამოვარდა.' },
  { word: 'ტყე', category: 'ბუნება', definition: 'ხეებითა და ბუჩქებით დაფარული ვრცელი ადგილი.', synonyms: ['უღრანი', 'კორომი'], exampleSentence: 'შემოდგომაზე ტყე ოქროსფრად შეიმოსა.' },
  { word: 'მდელო', category: 'ბუნება', definition: 'ბალახითა და ყვავილებით დაფარული სწორი ადგილი.', synonyms: ['ველი', 'საძოვარი'], exampleSentence: 'მწვანე მდელოზე პეპლები დაფრინავდნენ.' },
  { word: 'ჩანჩქერი', category: 'ბუნება', definition: 'სიმაღლიდან ვარდნილი მდინარის ან ნაკადულის წყალი.', synonyms: ['წყალვარდნილი'], exampleSentence: 'მთის კლდიდან გრილი ჩანჩქერი გადმოდიოდა.' },
  { word: 'განთიადი', category: 'ბუნება', definition: 'დღის დაწყების დრო, მზის ამოსვლის წინა პერიოდი.', synonyms: ['აისი', 'რიჟრაჟი'], exampleSentence: 'განთიადზე სოფელში სიჩუმე სუფევდა.' },
  { word: 'დაისი', category: 'ბუნება', definition: 'მზის ჩასვლის დრო.', synonyms: ['მწუხრი', 'შებინდება'], exampleSentence: 'დაისისას ზღვა წითლად შეიფერა.' },
  { word: 'ნისლი', category: 'ბუნება', definition: 'ჰაერში შეტივტივებული წყლის წვრილი წვეთები.', synonyms: ['ბურუსი'], exampleSentence: 'დილით ხეობა თეთრმა ნისლმა დაფარა.' },
  { word: 'კლდე', category: 'ბუნება', definition: 'მაღალი და ციცაბო ქვის მასა.', synonyms: ['სალი', 'პიტალო'], exampleSentence: 'არწივი მაღალ კლდეზე ბუდობდა.' },
  { word: 'ყინული', category: 'ბუნება', definition: 'გაყინული, მყარ მდგომარეობაში გადასული წყალი.', synonyms: ['სუსხი'], exampleSentence: 'ზამთარში ტბის ზედაპირი ყინულით დაიფარა.' },
  { word: 'გაზაფხული', category: 'ბუნება', definition: 'წელიწადის დრო ზამთარსა და ზაფხულს შორის.', synonyms: ['აპრილ-მაისი'], exampleSentence: 'გაზაფხულზე ბუნება იღვიძებს და ყვავის.' },

  // 2. ლიტერატურა (13)
  { word: 'პროზა', category: 'ლიტერატურა', definition: 'არაგარითმული, თავისუფალი თხრობითი ლიტერატურა.', synonyms: ['თხრობა'], exampleSentence: 'ქართული პროზა მდიდარია კლასიკური ნაწარმოებებით.' },
  { word: 'პოეზია', category: 'ლიტერატურა', definition: 'ლექსად დაწერილი მხატვრული შემოქმედება.', synonyms: ['მგოსნობა'], exampleSentence: 'პოეზია ადამიანის სულს ამაღლებს.' },
  { word: 'მეტაფორა', category: 'ლიტერატურა', definition: 'სიტყვის ან გამოთქმის გადატანითი მნიშვნელობით ხმარება.', synonyms: ['გადატანა'], exampleSentence: '„ოქროს გული“ ლამაზი მეტაფორაა.' },
  { word: 'სიუჟეტი', category: 'ლიტერატურა', definition: 'ნაწარმოებში განვითარებულ მოვლენათა თანმიმდევრობა.', synonyms: ['ამბავი', 'ფაბულა'], exampleSentence: 'რომანს ძალიან დაძაბული სიუჟეტი ჰქონდა.' },
  { word: 'პერსონაჟი', category: 'ლიტერატურა', definition: 'მხატვრული ნაწარმოების მოქმედი გმირი.', synonyms: ['გმირი'], exampleSentence: 'ამ მოთხრობის მთავარი პერსონაჟი ძალიან გულადია.' },
  { word: 'იგავი', category: 'ლიტერატურა', definition: 'მოკლე დამრიგებლური მოთხრობა გადატანითი მნიშვნელობით.', synonyms: ['არაკი'], exampleSentence: 'სულხან-საბა ორბელიანის იგავები სიბრძნითაა სავსე.' },
  { word: 'რითმა', category: 'ლიტერატურა', definition: 'ლექსის სტრიქონების ბოლოების ბგერითი თანხვედრა.', synonyms: ['თანახმიერება'], exampleSentence: 'ლექსს ძალიან მუსიკალური რითმა ჰქონდა.' },
  { word: 'ეპილოგი', category: 'ლიტერატურა', definition: 'ლიტერატურული ნაწარმოების დასკვნითი ნაწილი.', synonyms: ['დასასრული'], exampleSentence: 'ეპილოგში ავტორმა გმირების შემდგომი ბედი აღწერა.' },
  { word: 'პროლოგი', category: 'ლიტერატურა', definition: 'ნაწარმოების შესავალი ნაწილი.', synonyms: ['შესავალი'], exampleSentence: 'პროლოგმა მკითხველი მაშინვე დააინტერესა.' },
  { word: 'ალეგორია', category: 'ლიტერატურა', definition: 'აბსტრაქტული აზრის გამოხატვა კონკრეტული სახით.', synonyms: ['ქარაგმა'], exampleSentence: 'მოთხრობა სიკეთისა და ბოროტების ალეგორიაა.' },
  { word: 'მემუარები', category: 'ლიტერატურა', definition: 'ავტორის მოგონებები განვლილ ცხოვრებაზე.', synonyms: ['მოგონებები'], exampleSentence: 'მწერალმა სიბერეში საინტერესო მემუარები დაწერა.' },
  { word: 'სატირა', category: 'ლიტერატურა', definition: 'ნაკლოვანებების მწვავე დაცინვა და მხილება.', synonyms: ['ირონია'], exampleSentence: 'ილია ჭავჭავაძე ხშირად იყენებდა სატირას.' },
  { word: 'დიალოგი', category: 'ლიტერატურა', definition: 'ორ ან მეტ პირს შორის საუბარი.', synonyms: ['საუბარი', 'ბაასი'], exampleSentence: 'პიესა ცოცხალი დიალოგებით იყო აგებული.' },

  // 3. ემოციები (13)
  { word: 'სიხარული', category: 'ემოციები', definition: 'სასიამოვნო განცდა და ბედნიერების გრძნობა.', synonyms: ['ლხენა', 'მხიარულება'], exampleSentence: 'მეგობრების ნახვამ მას დიდი სიხარული მოჰგვარა.' },
  { word: 'თანაგრძნობა', category: 'ემოციები', definition: 'სხვისი გრძნობებისა და ტკივილის გაზიარება.', synonyms: ['თანადგომა', 'გულშემატკივრობა'], exampleSentence: 'თანაგრძნობა ადამიანებს აახლოებს.' },
  { word: 'იმედი', category: 'ემოციები', definition: 'სასურველის ახდენის რწმენა და მოლოდინი.', synonyms: ['სასოება'], exampleSentence: 'იმედი რთულ დროსაც გვაძლიერებს.' },
  { word: 'აღფრთოვანება', category: 'ემოციები', definition: 'ძლიერი მოწონებისა და გაოცების გრძნობა.', synonyms: ['აღტაცება'], exampleSentence: 'მაყურებლები სპექტაკლით აღფრთოვანებულნი დარჩნენ.' },
  { word: 'სიმშვიდე', category: 'ემოციები', definition: 'მღელვარების არარსებობა, წყნარი მდგომარეობა.', synonyms: ['სიწყნარე', 'აუღელვებლობა'], exampleSentence: 'მთაში სეირნობისას სრული სიმშვიდე ვიგრძენი.' },
  { word: 'მონატრება', category: 'ემოციები', definition: 'შორს მყოფი ადამიანის ან ადგილის ნახვის ძლიერი სურვილი.', synonyms: ['ნოსტალგია'], exampleSentence: 'სამშობლოს მონატრება მის ლექსებში იგრძნობოდა.' },
  { word: 'სიამაყე', category: 'ემოციები', definition: 'საკუთარი ან სხვისი მიღწევით გამოწვეული კმაყოფილება.', synonyms: ['თავმოყვარეობა'], exampleSentence: 'მშობლები შვილის წარმატებით სიამაყეს გრძნობდნენ.' },
  { word: 'სევდა', category: 'ემოციები', definition: 'მსუბუქი მწუხარება და ნაღვლიანი განწყობა.', synonyms: ['ნაღველი', 'დარდი'], exampleSentence: 'შემოდგომის წვიმამ მას მსუბუქი სევდა მოჰგვარა.' },
  { word: 'მადლიერება', category: 'ემოციები', definition: 'გაწეული სიკეთის დაფასების გრძნობა.', synonyms: ['მადლობა'], exampleSentence: 'მან მასწავლებლის მიმართ დიდი მადლიერება გამოხატა.' },
  { word: 'გამბედაობა', category: 'ემოციები', definition: 'შიშის დაძლევისა და მოქმედების უნარი.', synonyms: ['სიმამაცე', 'ვაჟკაცობა'], exampleSentence: 'გამბედაობა ნებისმიერი მიზნის მიღწევაში გვეხმარება.' },
  { word: 'მოთმინება', category: 'ემოციები', definition: 'სირთულეების მშვიდად ატანისა და ლოდინის უნარი.', synonyms: ['თმენა', 'ამტანობა'], exampleSentence: 'დიდ საქმეს მოთმინება და შრომა სჭირდება.' },
  { word: 'სიყვარული', category: 'ემოციები', definition: 'ღრმა ერთგულებისა და სითბოს გრძნობა.', synonyms: ['ტრფობა', 'სითბო'], exampleSentence: 'სიყვარული სამყაროს უკეთესს ხდის.' },
  { word: 'გაოცება', category: 'ემოციები', definition: 'მოულოდნელი ამბით გამოწვეული განცვიფრება.', synonyms: ['განცვიფრება'], exampleSentence: 'ბავშვების სახეზე გულწრფელი გაოცება ეხატა.' },

  // 4. საზოგადოება (12)
  { word: 'სტუმართმოყვარეობა', category: 'საზოგადოება', definition: 'სტუმრის გულთბილი მიღებისა და პატივისცემის ტრადიცია.', synonyms: ['მასპინძლობა'], exampleSentence: 'ქართული სტუმართმოყვარეობა ყველას აღაფრთოვანებს.' },
  { word: 'თანამშრომლობა', category: 'საზოგადოება', definition: 'საერთო მიზნისთვის ერთად შრომა.', synonyms: ['თანადგომა'], exampleSentence: 'გუნდური თანამშრომლობა წარმატების საწინდარია.' },
  { word: 'სამართლიანობა', category: 'საზოგადოება', definition: 'პატიოსანი და მიუკერძოებელი დამოკიდებულება.', synonyms: ['მართლმსაჯულება'], exampleSentence: 'სამართლიანობა ჯანსაღი საზოგადოების საფუძველია.' },
  { word: 'პასუხისმგებლობა', category: 'საზოგადოება', definition: 'საკუთარ ქმედებებზე ვალდებულების გაცნობიერება.', synonyms: ['ვალდებულება'], exampleSentence: 'თითოეულ მოქალაქეს აქვს თავისი პასუხისმგებლობა.' },
  { word: 'ტრადიცია', category: 'საზოგადოება', definition: 'თაობიდან თაობაზე გადმოცემული წეს-ჩვეულება.', synonyms: ['ადათი', 'ჩვეულება'], exampleSentence: 'ეს ლამაზი ტრადიცია საუკუნეებს ითვლის.' },
  { word: 'ერთობა', category: 'საზოგადოება', definition: 'ადამიანთა მტკიცე კავშირი და თანხმობა.', synonyms: ['ერთიანობა'], exampleSentence: 'საზოგადოების ერთობა ქვეყანას აძლიერებს.' },
  { word: 'კულტურა', category: 'საზოგადოება', definition: 'საზოგადოების სულიერი და მატერიალური მიღწევების ერთობლიობა.', synonyms: ['ცივილიზაცია'], exampleSentence: 'ქართული კულტურა უძველესი და მრავალფეროვანია.' },
  { word: 'მოქალაქეობა', category: 'საზოგადოება', definition: 'სახელმწიფოსადმი კუთვნილება და მასთან დაკავშირებული უფლება-მოვალეობები.', synonyms: ['საზოგადოებრივი პასუხისმგებლობა'], exampleSentence: 'აქტიური მოქალაქეობა ქვეყნის განვითარებას უწყობს ხელს.' },
  { word: 'თავისუფლება', category: 'საზოგადოება', definition: 'დამოუკიდებლობა და საკუთარი ნებით მოქმედების უფლება.', synonyms: ['დამოუკიდებლობა'], exampleSentence: 'თავისუფლება ადამიანის უმაღლესი ღირებულებაა.' },
  { word: 'მეგობრობა', category: 'საზოგადოება', definition: 'ურთიერთნდობასა და პატივისცემაზე დაფუძნებული კავშირი.', synonyms: ['ძმობა', 'ამხანაგობა'], exampleSentence: 'ნამდვილი მეგობრობა დროს უძლებს.' },
  { word: 'ზრდილობა', category: 'საზოგადოება', definition: 'საზოგადოებაში მიღებული თავაზიანი ქცევის წესები.', synonyms: ['თავაზიანობა', 'ეთიკა'], exampleSentence: 'ზრდილობა ადამიანს ყოველთვის ამშვენებს.' },
  { word: 'ქველმოქმედება', category: 'საზოგადოება', definition: 'გაჭირვებულთა უანგარო დახმარება.', synonyms: ['სიკეთე', 'მოწყალება'], exampleSentence: 'ქველმოქმედება ბევრ ადამიანს აძლევს იმედს.' },

  // 5. განათლება (12)
  { word: 'წიგნიერება', category: 'განათლება', definition: 'კითხვის, წერისა და ტექსტის გააზრების უნარი.', synonyms: ['განათლებულობა', 'მწიგნობრობა'], exampleSentence: 'წიგნიერება ადამიანს სამყაროს შეცნობაში ეხმარება.' },
  { word: 'ცოდნა', category: 'განათლება', definition: 'სწავლითა და გამოცდილებით შეძენილი ინფორმაცია.', synonyms: ['განსწავლულობა'], exampleSentence: 'ცოდნა ყველაზე ძვირფასი განძია.' },
  { word: 'შთაგონება', category: 'განათლება', definition: 'შემოქმედებითი აღმაფრენა და ახლის შექმნის სურვილი.', synonyms: ['აღმაფრენა', 'მუზა'], exampleSentence: 'წიგნის კითხვა ახალგაზრდებისთვის შთაგონებაა.' },
  { word: 'გამჭრიახობა', category: 'განათლება', definition: 'სწრაფი აზროვნებისა და არსის წვდომის უნარი.', synonyms: ['გონებამახვილობა'], exampleSentence: 'მისმა გამჭრიახობამ რთული ამოცანა მარტივად ამოხსნა.' },
  { word: 'კვლევა', category: 'განათლება', definition: 'საკითხის საფუძვლიანი შესწავლა და ანალიზი.', synonyms: ['ძიება'], exampleSentence: 'მეცნიერებმა მნიშვნელოვანი კვლევა ჩაატარეს.' },
  { word: 'მჭევრმეტყველება', category: 'განათლება', definition: 'ლამაზად, გამართულად და დამაჯერებლად საუბრის ხელოვნება.', synonyms: ['რიტორიკა'], exampleSentence: 'მჭევრმეტყველება მსმენელზე დიდ შთაბეჭდილებას ახდენს.' },
  { word: 'ანალიზი', category: 'განათლება', definition: 'მოვლენის ან ტექსტის ნაწილებად დაშლა და შესწავლა.', synonyms: ['განხილვა'], exampleSentence: 'გაკვეთილზე მოთხრობის დეტალური ანალიზი გავაკეთეთ.' },
  { word: 'ლოგიკა', category: 'განათლება', definition: 'თანმიმდევრული და სწორი მსჯელობის მეცნიერება.', synonyms: ['აზროვნება'], exampleSentence: 'მათემატიკა ადამიანს ლოგიკას უვითარებს.' },
  { word: 'მეხსიერება', category: 'განათლება', definition: 'ინფორმაციის დამახსოვრებისა და აღდგენის უნარი.', synonyms: ['ხსოვნა'], exampleSentence: 'კითხვა და ვარჯიში მეხსიერებას აუმჯობესებს.' },
  { word: 'დისკუსია', category: 'განათლება', definition: 'საკითხის ერთობლივი განხილვა და აზრთა გაცვლა.', synonyms: ['მსჯელობა', 'კამათი'], exampleSentence: 'კლასში საინტერესო დისკუსია გაიმართა.' },
  { word: 'ნიჭი', category: 'განათლება', definition: 'ბუნებრივი უნარი და მიდრეკილება რაიმე საქმისადმი.', synonyms: ['ტალანტი', 'უნარი'], exampleSentence: 'შრომის გარეშე ნიჭიც კი ვერ განვითარდება.' },
  { word: 'სიბრძნე', category: 'განათლება', definition: 'ღრმა ცოდნასა და ცხოვრებისეულ გამოცდილებაზე დაფუძნებული გონიერება.', synonyms: ['გონიერება'], exampleSentence: 'ხალხური ანდაზები დიდ სიბრძნეს ინახავს.' },

  // 6. ყოველდღიური ცხოვრება (12)
  { word: 'დილა', category: 'ყოველდღიური ცხოვრება', definition: 'დღის საწყისი მონაკვეთი მზის ამოსვლიდან შუადღემდე.', synonyms: ['ცისკარი'], exampleSentence: 'ყოველ დილით ადრე ვიღვიძებ და ვვარჯიშობ.' },
  { word: 'საუზმე', category: 'ყოველდღიური ცხოვრება', definition: 'დილის პირველი კვება.', synonyms: ['ხემსი'], exampleSentence: 'ჯანსაღი საუზმე მთელი დღის ენერგიას გვაძლევს.' },
  { word: 'მეზობელი', category: 'ყოველდღიური ცხოვრება', definition: 'ადამიანი, რომელიც შენს გვერდით ცხოვრობს.', synonyms: ['მოყვასი'], exampleSentence: 'კარგი მეზობელი დიდი სიმდიდრეა.' },
  { word: 'სახლი', category: 'ყოველდღიური ცხოვრება', definition: 'შენობა, სადაც ადამიანი ცხოვრობს.', synonyms: ['ბინა', 'კერა'], exampleSentence: 'სახლი სითბოთი და სიმყუდროვითაა სავსე.' },
  { word: 'ბაზარი', category: 'ყოველდღიური ცხოვრება', definition: 'ადგილი, სადაც სხვადასხვა საქონელი იყიდება.', synonyms: ['სავაჭრო'], exampleSentence: 'ბაზარში ახალი ხილი და ბოსტნეული ვიყიდეთ.' },
  { word: 'გზა', category: 'ყოველდღიური ცხოვრება', definition: 'მიმოსვლისთვის განკუთვნილი ზოლი.', synonyms: ['ბილიკი', 'ქუჩა'], exampleSentence: 'სკოლისკენ მიმავალი გზა ხეებით იყო დაჩრდილული.' },
  { word: 'საათი', category: 'ყოველდღიური ცხოვრება', definition: 'დროის საზომი ხელსაწყო ან დროის ერთეული.', synonyms: ['დრო'], exampleSentence: 'კედლის საათი ზუსტ დროს აჩვენებდა.' },
  { word: 'წერილი', category: 'ყოველდღიური ცხოვრება', definition: 'ქაღალდზე ან ელექტრონულად გაგზავნილი შეტყობინება.', synonyms: ['ბარათი'], exampleSentence: 'მეგობარს თბილი წერილი მივწერე.' },
  { word: 'სამსახური', category: 'ყოველდღიური ცხოვრება', definition: 'მუდმივი საქმიანობა ან შრომითი ადგილი.', synonyms: ['საქმე', 'თანამდებობა'], exampleSentence: 'მას თავისი სამსახური ძალიან უყვარს.' },
  { word: 'დასვენება', category: 'ყოველდღიური ცხოვრება', definition: 'შრომის შემდეგ ძალების აღდგენის დრო.', synonyms: ['შვებულება', 'პაუზა'], exampleSentence: 'შაბათ-კვირას ოჯახთან ერთად დასვენება დავგეგმეთ.' },
  { word: 'სადილი', category: 'ყოველდღიური ცხოვრება', definition: 'შუადღის ძირითადი კვება.', synonyms: ['ტრაპეზი'], exampleSentence: 'ბებიამ გემრიელი სადილი მოამზადა.' },
  { word: 'საღამო', category: 'ყოველდღიური ცხოვრება', definition: 'დღის ბოლო მონაკვეთი მზის ჩასვლისას.', synonyms: ['ბინდი'], exampleSentence: 'საღამოს მთელი ოჯახი ერთად შეიკრიბა.' },
];

async function seedDictionary() {
  const connected = await connectDB();
  if (!connected) process.exit(1);

  let systemUser = await User.findOne({ email: 'system@sitkva.ge' });
  if (!systemUser) {
    systemUser = await User.create({
      name: 'სიტყვა.ge',
      email: 'system@sitkva.ge',
      password: 'system_seeded_account_2026',
      role: 'admin',
    });
  }

  let added = 0;
  for (const item of dictionaryWords) {
    const existing = await Vocabulary.findOne({ word: item.word, isCatalog: true });
    if (!existing) {
      await Vocabulary.create({
        ...item,
        isCatalog: true,
        user: systemUser._id,
      });
      added++;
    }
  }

  const totalCatalog = await Vocabulary.countDocuments({ isCatalog: true });
  console.log(`Dictionary seed complete. Added ${added} new words. Total catalog words in DB: ${totalCatalog}`);
  process.exit(0);
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  seedDictionary().catch((err) => {
    console.error('Dictionary seed failed:', err.message);
    process.exit(1);
  });
}
