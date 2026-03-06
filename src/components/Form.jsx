import axios from 'axios';
import { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import "../../src/index.css";

const errorMessages = {
  name: 'En az 3 karakter olmalidir.',
  checkbox: 'En az 4, en fazla 10 malzeme seçmelisin.',
  size: 'Bir boyut seçmelisin.',
  thickness: 'Bir hamur seçmelisin.',
};

const initialForm = {
  isim: '',
  boyut: '',
  hamur: '',
  malzemeler: [],
  ozel: '',
  adet: 1,
};

const malzemeListesi = [
  'Pepperoni',
  'Sosis',
  'Kanada Jambonu',
  'Tavuk Izgara',
  'Sogan',
  'Domates',
  'Misir',
  'Sucuk',
  'Jalepeno',
  'Sarmisak',
  'Biber',
  'Ananas',
  'Kabak',
];

const getValidation = (values) => {
  const name = values.isim.trim().length < 3;
  const checkbox = values.malzemeler.length < 4 || values.malzemeler.length > 10;
  const size = values.boyut === '';
  const thickness = values.hamur === '';

  return {
    name,
    checkbox,
    size,
    thickness,
    isValid: !(name || checkbox || size || thickness),
  };
};

const Form = () => {
  const [errors, setErrors] = useState({
    name: false,
    checkbox: false,
    size: false,
    thickness: false,
  });
  const [isInvalid, setIsInvalid] = useState(true);
  const [form, setForm] = useState(initialForm);
  const history = useHistory();

  useEffect(() => {
    const validation = getValidation(form);
    setErrors({
      name: validation.name,
      checkbox: validation.checkbox,
      size: validation.size,
      thickness: validation.thickness,
    });
    setIsInvalid(!validation.isValid);
  }, [form]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      const updated = checked
        ? [...form.malzemeler, value]
        : form.malzemeler.filter((malzeme) => malzeme !== value);

      setForm({ ...form, malzemeler: updated });
      return;
    }

    setForm({ ...form, [name]: value });
  };

  const increaseAdet = () => {
    setForm((prev) => ({ ...prev, adet: prev.adet + 1 }));
  };

  const decreaseAdet = () => {
    setForm((prev) => ({ ...prev, adet: Math.max(1, prev.adet - 1) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validation = getValidation(form);
    setErrors({
      name: validation.name,
      checkbox: validation.checkbox,
      size: validation.size,
      thickness: validation.thickness,
    });

    if (!validation.isValid) {
      return;
    }

    try {
      const response = await axios.post('https://reqres.in/api/pizza', form, {
        headers: { 'x-api-key': 'reqres_20ce181443d94730803e44c21e6c1882' },
      });

      console.log('Siparis ozeti:', response.data);
      history.push('/ordered');
    } catch (error) {
      console.error('Siparis gonderilemedi:', error);
    }
  };

  return (
    <div className="form-container">
      <form className="form" onSubmit={handleSubmit} data-cy="order-form">
        <h2>Position Absolute Aci Pizza</h2>
        <div className="rating">
          <p>85.50TL</p>
          <p>4.9</p>
          <p>(200)</p>
        </div>

        <p className="desc">
          Frontent Dev olarak hala position:absolute kullanıyorsan bu çok acı pizza tam sana göre. Pizza, domates, peynir ve genellikle çeşitli diğer malzemelerle kaplanmış, daha sonra geleneksel olarak odun ateşinde bir fırında yüksek sıcaklıkta pişirilen, genellikle yuvarlak, düzleştirilmiş mayalı buğday bazlı hamurdan oluşan İtalyan kökenli lezzetli bir yemektir. . Küçük bir pizzaya bazen pizzetta denir.
        </p>

        <div className="sizesAndThickness">
          <div className="sizes">
            <h3>Boyut Sec</h3>

            <label htmlFor="kucuk">
              <input
                type="radio"
                id="kucuk"
                name="boyut"
                value="kucuk"
                checked={form.boyut === 'kucuk'}
                onChange={handleChange}
                required
                data-cy="size-kucuk"
              />
              Kucuk
            </label>

            <label htmlFor="orta">
              <input
                type="radio"
                id="orta"
                name="boyut"
                value="orta"
                checked={form.boyut === 'orta'}
                onChange={handleChange}
                required
                data-cy="size-orta"
              />
              Orta
            </label>

            <label htmlFor="buyuk">
              <input
                type="radio"
                id="buyuk"
                name="boyut"
                value="buyuk"
                checked={form.boyut === 'buyuk'}
                onChange={handleChange}
                required
                data-cy="size-buyuk"
              />
              Buyuk
            </label>

            {errors.size && <p className='error'>{errorMessages.size}</p>}
          </div>

          <div className="thickness">
            <h4>Hamur Seç *</h4>
            
            <select
              name="hamur"
              onChange={handleChange}
              value={form.hamur}
              required
              data-cy="hamur-select"
            >
              <option value="">Hamur Kalinligi</option>
              <option value="Ince">Ince</option>
              <option value="Normal">Normal</option>
              <option value="Kalin">Kalin</option>
            </select>
            {errors.thickness && <p className='error'>{errorMessages.thickness}</p>}
          </div>
        </div>

        <div className="ek-malzemeler">
          <h3>Ek Malzemeler</h3>
          
          <div className="checkbox-container">
            {malzemeListesi.map((malzeme, index) => (
              <label key={malzeme}>
                <input
                  type="checkbox"
                  value={malzeme}
                  checked={form.malzemeler.includes(malzeme)}
                  onChange={handleChange}
                  data-cy={`topping-${index}`}
                />{' '}
                {malzeme}
              </label>
            ))}
          </div>
          {errors.checkbox && <p className='error'>{errorMessages.checkbox}</p>}
        </div>

        <div className="siparis-notu">
          <label htmlFor="isim">Isim</label>
          <input
            id="isim"
            name="isim"
            value={form.isim}
            onChange={handleChange}
            type="text"
            placeholder="Isminiz"
            required
            minLength={3}
            data-cy="name-input"
          />
          {errors.name && <p className='error'>{errorMessages.name}</p>}

          <label htmlFor="ozel">Siparis Notu</label>
          <textarea
            id="ozel"
            name="ozel"
            value={form.ozel}
            onChange={handleChange}
            placeholder="Siparise eklemek istedigin bir not var mi?"
            rows={4}
            data-cy="note-textarea"
          />
        </div>

        <div className="siparis-toplami">
          <div className="buttons">
            <button type="button" onClick={decreaseAdet} data-cy="decrease-adet">
              -
            </button>
            <p data-cy="adet-value">{form.adet}</p>
            <button type="button" onClick={increaseAdet} data-cy="increase-adet">
              +
            </button>
          </div>

          <div className="s-toplami">
            <h3>Siparis Toplami</h3>
            <p>
              Secimler: <span>{form.malzemeler.length * 5} TL</span>
            </p>
            <p>
              Toplam: <span>{(85.5 + form.malzemeler.length * 5) * form.adet} TL</span>
            </p>

            <button type="submit" disabled={isInvalid} data-cy="submit-order">
              SİPARİŞ VER
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Form;
