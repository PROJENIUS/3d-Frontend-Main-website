/**
 * FILE: policyContent.js
 * PATH: ProJenius-3D-Website-Frontend/src/pages/Policies/policyContent.js
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: Text for the Shipping, Returns & Refunds, Privacy and Terms pages.
 * NOTE: Review with the ProJenius team before launch. Avoid promising delivery dates or terms the studio cannot honour.
 */
export const COMPANY = {
  name: "ProJenius Innovation Technology Pvt. Ltd.",
  brand: "ProJenius 3D",
  address: "Plot No 3, Erikkarai Street, Velmurugan Nagar, Madurai - 625016, Tamil Nadu",
  email: "teamprojenius@gmail.com",
  phone: "+91 89254 50473",
};

export const POLICIES = {
  shipping: {
    title: "Shipping Policy",
    intro:
      "Every order is printed and finished in our Madurai studio. Here is how we get it to you.",
    sections: [
      {
        heading: "Where we deliver",
        body: [
          "We ship across India through trusted courier partners. You can also choose free pickup from our Madurai studio at checkout.",
        ],
      },
      {
        heading: "Delivery charges",
        body: [
          "Standard delivery is ₹79 and becomes free when your order is above the free-shipping amount shown at checkout.",
          "Express delivery is ₹179, where available.",
          "Studio pickup is always free.",
        ],
      },
      {
        heading: "When your order ships",
        body: [
          "Ready-made products usually leave the studio after we confirm your order. Personalised and made-to-order items are printed after you approve the details, so they take longer.",
          "We share the expected dispatch time when we confirm your order, and a tracking reference once it ships.",
        ],
      },
      {
        heading: "Bulk and event orders",
        body: [
          "Timelines for bulk orders are agreed in your quote, including the sample step. Please tell us your event date when you enquire.",
        ],
      },
    ],
  },
  returns: {
    title: "Returns & Refunds",
    intro:
      "We check every print before it leaves the studio. If something isn't right, we'll make it right.",
    sections: [
      {
        heading: "Damaged or wrong item",
        body: [
          "If your order arrives damaged, broken or different from what you ordered, contact us within 48 hours of delivery with your order number and clear photos of the item and packaging.",
          "After we review it, we will reprint the item or refund you.",
        ],
      },
      {
        heading: "Personalised and custom items",
        body: [
          "Items made with your name, photo, file or design are made only for you, so they cannot be returned or exchanged for a change of mind.",
          "They are still covered if they arrive damaged, defective or different from the approved preview.",
        ],
      },
      {
        heading: "Ready-made products",
        body: [
          "Unused ready-made products in their original packaging may be returned within 7 days of delivery. Return shipping is paid by the customer unless the item was damaged or wrong.",
        ],
      },
      {
        heading: "Cancellations",
        body: [
          "You can cancel free of charge before we start printing. Once printing has started, custom and personalised orders cannot be cancelled.",
        ],
      },
      {
        heading: "How refunds are paid",
        body: [
          "Approved refunds go back to the original payment method. For cash on delivery orders, we refund to your bank account or UPI ID.",
          "The time for the money to reach you depends on your bank or payment provider.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro:
      "We only collect what we need to make and deliver your order, and we never sell your data.",
    sections: [
      {
        heading: "What we collect",
        body: [
          "Your name, email, phone number and delivery address when you order or send an enquiry.",
          "Files and photos you upload for custom prints or figurines.",
          "Your cart, saved in your own browser so it stays between visits.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "To prepare quotes, make and deliver your order, and contact you about it.",
          "Your uploaded photos and files are used only to make your item. We will not share them on our website or social media without your permission.",
        ],
      },
      {
        heading: "Who we share it with",
        body: [
          "Only the services needed to run the store: our courier partners for delivery, our payment provider for online payments, and our secure file storage and email providers.",
          "We do not sell or rent your personal data.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can ask us to see, correct or delete your personal data, or to delete files you uploaded, by writing to us. We keep order records only as long as needed for accounts and legal reasons.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "The simple rules for ordering from ProJenius 3D.",
    sections: [
      {
        heading: "Orders and prices",
        body: [
          "Prices are shown in Indian Rupees. An order is confirmed when our studio accepts it. If a product cannot be made, we will tell you and refund any payment.",
          "Custom prints, figurines and bulk orders are priced by quote. The quote you approve is the price you pay.",
        ],
      },
      {
        heading: "Your files and designs",
        body: [
          "You confirm that you have the right to use any file, photo, logo or design you send us. We may decline requests that copy someone else's brand or characters, or that are unsafe or illegal.",
        ],
      },
      {
        heading: "About 3D-printed items",
        body: [
          "3D prints can show fine layer lines and small colour differences from screen previews. These are part of the process, not defects.",
          "Some items have small parts and are not suitable for children under 3. Adult supervision is recommended.",
        ],
      },
      {
        heading: "Contact and complaints",
        body: [
          "For any question or complaint about an order, contact us using the details below. We aim to respond within 2 working days.",
        ],
      },
    ],
  },
};
