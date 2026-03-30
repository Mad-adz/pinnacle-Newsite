const ContactCard = () => {
  return (
    <>
      <div className="bg-white rounded-lg overflow-hidden transform transition duration-500 shadow-sm hover:shadow-md">
        <div className="px-6 py-4 bg-gradient-to-r from-sky-200 via-blue-200 to-blue-200">
          <div className="flex justify-between items-center">
            <div className="text-lg font-montserrat font-bold">
              Visit Our Office
            </div>
          </div>
        </div>

        <div className="px-6 py-4">
          <div className="flex flex-col gap-2  mb-2">
            <p>
              <span className="font-medium">Email : </span>
              <a
                href={`mailto:pinnaclefinance2025@gmail.com`}
                className="group-hover:text-white hover:underline"
              >
                pinnaclefinance2025@gmail.com
              </a>
            </p>

            <p>
              <span className="font-medium">Mobile : </span>
              <a
                href={`tel:+919042557589`}
                className="group-hover:text-white hover:underline"
              >
                +91 9042557589
              </a>
            </p>

            <p>
              <span className="font-medium">Landline : </span>
              <a
                href={`tel:04431528443`}
                className="group-hover:text-white hover:underline"
              >
                044-31528443
              </a>
            </p>
          </div>
          <hr />
          <div className="flex flex-col gap-2 mt-2">
            <p>
              <span className="font-medium">Working Hours : </span> Mon-Sat
            </p>
            <p>
              <span className="font-medium">Morning : </span> 10.00 AM - 1.00 PM
            </p>
            <p>
              <span className="font-medium">Evening : </span> 5.00 PM - 8.00 PM
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactCard;
