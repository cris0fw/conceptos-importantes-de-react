import { memo, useCallback, useState } from "react";

interface Contact {
  id: number;
  name: string;
  phone: string;
}

interface ContactProps {
  contact: Contact;
  onCall: (phone: string) => void;
}

const ContactCallback = memo(({ contact, onCall }: ContactProps) => {
  console.log(`Renderizando contacto ${contact.name}`);

  return (
    <div>
      <h3>{contact.name}</h3>
      <p>Telefono: {contact.phone}</p>
      <button onClick={() => onCall(contact.name)}>LLamar</button>
    </div>
  );
});

export const PhoneBook = () => {
  const [contact, setContact] = useState<Contact[]>([
    {
      id: 1,
      name: "Luis",
      phone: "123-453-343",
    },
    {
      id: 2,
      name: "Micaela",
      phone: "234-325-213",
    },
    {
      id: 3,
      name: "In",
      phone: "453-453-213",
    },
  ]);

  const [log, setLog] = useState<string>("");

  const makeCall = useCallback(
    (phone: string) => setLog(`LLamando al ${phone}`),
    [],
  );

  const addPhone = () => {
    const newContact = {
      id: contact.length + 1,
      name: `Contacto ${contact.length + 1}`,
      phone: `${Math.floor(1000000 + Math.random() * 90000000)}`,
    };

    setContact([...contact, newContact]);
  };

  return (
    <div>
      <h2>Agenda contacto</h2>
      {contact.map((item) => (
        <ContactCallback key={item.id} contact={item} onCall={makeCall} />
      ))}
      <button onClick={addPhone}>Agregar numero</button>
      <p>{log}</p>
    </div>
  );
};
