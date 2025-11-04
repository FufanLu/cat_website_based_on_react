import Accordion from '../components/Accordion';

function Care() {
  const faqItems = [
    {
      title: 'How often should I feed my cat?',
      content: (
        <div>
          <p>Adult cats typically need to be fed twice a day, about 12 hours apart. However, this can vary based on your cat's age, health, and specific dietary needs.</p>
          <ul>
            <li><strong>Kittens (under 6 months):</strong> 3-4 meals per day</li>
            <li><strong>Adult cats (1-10 years):</strong> 2 meals per day</li>
            <li><strong>Senior cats (over 10 years):</strong> 2-3 smaller meals per day</li>
          </ul>
          <p>Always consult with your veterinarian to determine the best feeding schedule for your specific cat.</p>
        </div>
      )
    },
    {
      title: 'How much exercise does my cat need?',
      content: (
        <div>
          <p>Cats need regular exercise to maintain their physical and mental health. Aim for at least two 15-minute play sessions per day, though more active breeds may need additional stimulation.</p>
          <p>Interactive toys like feather wands, laser pointers, and puzzle feeders are excellent ways to keep your cat active. Creating vertical spaces with cat trees and shelves also encourages natural climbing and jumping behaviors.</p>
          <p>Remember that indoor cats especially need scheduled playtime to prevent obesity and behavior problems that can result from boredom.</p>
        </div>
      )
    },
    {
      title: 'How do I introduce a new cat to my home?',
      content: (
        <div>
          <p>Introducing a new cat to your home should be done gradually to minimize stress:</p>
          <ol>
            <li><strong>Create a safe room</strong> with food, water, litter, toys, and bedding.</li>
            <li><strong>Allow the cat to explore this room alone</strong> for a few days to become comfortable.</li>
            <li><strong>Gradually increase exposure</strong> to other areas of the home.</li>
            <li><strong>If you have other pets,</strong> introduce them slowly. Start with scent exchange, then visual contact through a gate, before supervised face-to-face meetings.</li>
          </ol>
          <p>Be patient; the adjustment period can take anywhere from a few days to several weeks depending on your cat's personality.</p>
        </div>
      )
    },
    {
      title: 'What vaccinations does my cat need?',
      content: (
        <div>
          <p>Core vaccinations recommended for all cats include:</p>
          <ul>
            <li><strong>Rabies:</strong> Required by law in most areas</li>
            <li><strong>FVRCP (Feline Viral Rhinotracheitis, Calicivirus, Panleukopenia):</strong> Protects against common respiratory infections and feline distemper</li>
          </ul>
          <p>Non-core vaccinations that may be recommended based on lifestyle include:</p>
          <ul>
            <li><strong>FeLV (Feline Leukemia Virus):</strong> Often recommended for outdoor cats or cats in multi-cat households</li>
            <li><strong>Bordetella:</strong> May be recommended for cats in boarding facilities</li>
          </ul>
          <p>Your veterinarian will recommend a vaccination schedule based on your cat's age, health, and risk factors.</p>
        </div>
      )
    },
    {
      title: 'How can I tell if my cat is sick?',
      content: (
        <div>
          <p>Common signs of illness in cats include:</p>
          <ul>
            <li>Changes in appetite (eating more or less than usual)</li>
            <li>Weight loss or gain</li>
            <li>Increased thirst or urination</li>
            <li>Lethargy or decreased activity</li>
            <li>Changes in grooming habits</li>
            <li>Vomiting or diarrhea</li>
            <li>Coughing, sneezing, or difficulty breathing</li>
            <li>Changes in litter box habits</li>
            <li>Hiding more than usual</li>
          </ul>
          <p>Cats often hide signs of illness, so any behavioral changes should be taken seriously. If you notice any of these symptoms, consult with your veterinarian promptly.</p>
        </div>
      )
    }
  ];
  
  const careCategories = [
    {
      title: 'Nutrition',
      tips: [
        'Feed high-quality cat food appropriate for your cat\'s age and health status',
        'Always provide fresh, clean water',
        'Avoid giving human food, especially chocolate, onions, garlic, and alcohol',
        'Consult your vet about portion sizes to prevent obesity',
        'Consider wet food to increase water intake, especially for male cats'
      ]
    },
    {
      title: 'Grooming',
      tips: [
        'Brush short-haired cats weekly and long-haired cats daily',
        'Trim nails every 2-3 weeks',
        'Clean ears monthly with a cat-safe ear cleaner',
        'Brush teeth regularly with cat-specific toothpaste',
        'Provide regular flea and tick prevention as recommended by your vet'
      ]
    },
    {
      title: 'Environment',
      tips: [
        'Provide at least one litter box per cat, plus one extra',
        'Clean litter boxes daily and replace litter completely weekly',
        'Offer scratching posts and pads to protect your furniture',
        'Create vertical space with cat trees, shelves, or window perches',
        'Provide safe toys for mental stimulation and exercise'
      ]
    },
    {
      title: 'Health Care',
      tips: [
        'Schedule annual veterinary check-ups (twice yearly for seniors)',
        'Stay current on vaccinations',
        'Use monthly parasite prevention',
        'Consider microchipping for identification',
        'Spay or neuter to prevent health issues and unwanted litters'
      ]
    }
  ];

  return (
    <div className="care-page container">
      <section className="section">
        <h1>Cat Care Guidelines</h1>
        <p className="section-description">
          Proper care is essential for your cat's health and happiness. Below you'll find
          comprehensive information on nutrition, grooming, health care, and creating an
          enriching environment for your feline friend.
        </p>
      </section>
      
      <section className="care-tips-section section">
        <h2>Essential Care Tips</h2>
        <div className="care-categories">
          {careCategories.map((category, index) => (
            <div key={index} className="care-category">
              <div className="category-header">
                <span className="category-icon" aria-hidden="true">{category.icon}</span>
                <h3>{category.title}</h3>
              </div>
              <ul className="tip-list">
                {category.tips.map((tip, tipIndex) => (
                  <li key={tipIndex}>{tip}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      
      <section className="faq-section section">
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions about cat care and behavior.</p>
        <Accordion items={faqItems} />
      </section>
      
      <section className="special-care-section section">
        <h2>Special Care Considerations</h2>
        
        <div className="care-subsection">
          <h3>Kitten Care</h3>
          <p>
            Kittens require special attention during their first year of life. They need more
            frequent feeding, kitten-specific nutrition, socialization, and a series of vaccinations
            to protect them from common diseases.
          </p>
          <p>
            Start handling and grooming your kitten early to get them accustomed to these activities.
            Provide safe toys and supervised play to help them develop physical skills and prevent
            destructive behavior.
          </p>
        </div>
        
        <div className="care-subsection">
          <h3>Senior Cat Care</h3>
          <p>
            As cats age, their needs change. Senior cats (generally over 10 years old) may
            require more frequent veterinary check-ups, adjusted nutrition, and accommodations
            for decreased mobility or sensory function.
          </p>
          <p>
            Watch for signs of common age-related conditions like arthritis, kidney disease,
            hyperthyroidism, and dental issues. Early detection can significantly improve
            outcomes for these conditions.
          </p>
        </div>
        
        <div className="care-subsection">
          <h3>Seasonal Considerations</h3>
          <p>
            <strong>Summer:</strong> Prevent overheating by ensuring access to cool, shaded areas
            and fresh water. Be vigilant about parasite prevention.
          </p>
          <p>
            <strong>Winter:</strong> Provide warm sleeping areas away from drafts. Indoor-outdoor
            cats may need limited outside time in extreme cold. Check paws for ice or salt damage.
          </p>
          <p>
            <strong>Spring/Fall:</strong> These shedding seasons may require more frequent grooming.
            Spring brings increased parasite activity, so ensure prevention is up to date.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Care;