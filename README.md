# 3D Trafik Işığı Simülasyonu

Dört yönlü bir kavşağın trafik ışıklarını ve araç kuyruklarını yöneten, tarayıcıda çalışan 3D simülasyon. TypeScript ve Three.js ile yazıldı.

Projenin amacı, tasarım kalıplarını gerçek bir problem üzerinde kullanmaktır. Işık geçişleri, süre hesabı, araç üretimi ve kullanıcı işlemleri birbirinden bağımsız değiştirilebilir.

![Simülasyondan ekran görüntüsü](images/simulasyon.png)

## Özellikler

- Dört yöne araç ekleme (araba ve otobüs)
- Trafiğe göre değişen yeşil ışık süresi
- Duraklatma, 1x / 4x hız ve son işlemi geri alma
- Çalışırken trafik ışığı modelini değiştirme
- Işık değişimlerinin olay listesi
- Her yönün kaç kez yeşil yandığını sayan, açılıp kapanabilen istatistik

## Çalıştırma

```bash
npm install
npm run dev
```

Testler için:

```bash
npm test
```

## Simülasyon kuralları

- **Fazlar:** Kuzey–Güney ve Doğu–Batı sırayla geçer. Bir çift yeşilken diğeri kırmızıdır.
- **Işık sırası:** kırmızı → yeşil → sarı → kırmızı. Sarı 2 saniye sürer.
- **Yeşil süresi:** Normalde 7 saniyedir. Herhangi bir kuyrukta 3 veya daha fazla araç varsa `5 + kuyruktaki araç sayısı` olur, en fazla 12 saniye.
- **Kuyruk:** Her yönde en fazla 6 araç bekler. Araçlar sırayla geçer.
- **Geçiş:** Araç yeşilde kavşağa girer. Girmiş olan araç ışık değişse de geçişini tamamlar. Otobüs arabadan yavaş geçer.
- **Geri alma:** Kavşağa girmiş veya geçmiş araç geri alınamaz.

## Mimari

```mermaid
flowchart LR
  main[main.ts] --> facade[KavsakArayuzu]
  main --> sahne[KavsakSahnesi]
  facade --> gecmis[KomutGecmisi]
  facade --> sim[KavsakSimulasyonu]
  facade --> saat[SimulasyonSaati]
  sim --> isik[TrafikIsigi]
  sim --> fabrika[AracFabrikasi]
  sahne --> gosterge[IsikGostergesi]
```

| Klasör | Görevi |
|--------|--------|
| `src/domain/` | Kavşak, ışık ve saat kuralları |
| `src/patterns/` | Tasarım kalıpları, her kalıp kendi klasöründe |
| `src/view/` | Three.js sahnesi ve 3D modeller |
| `src/main.ts` | Butonları ve sahneyi simülasyona bağlar |

Simülasyon kuralları sahneyi bilmez. Sahne sadece `anlik()` ile verilen durumu çizer.

## Kullanılan kalıplar

| Kalıp | Neden | Nasıl |
|--------|--------|--------|
| [State](src/patterns/state/) | Renk geçişlerini if-else ile dağıtmamak | `KirmiziDurum`, `YesilDurum` ve `SariDurum` kendi süresini ve sonraki durumu belirler |
| [Strategy](src/patterns/strategy/) | Yeşil süresinin hesabını çalışırken değiştirmek | Kuyruk uzayınca `SabitZamanlama` yerine `UyarlanabilirZamanlama` kullanılır |
| [Observer](src/patterns/observer/) | Işığı olay listesine bağımlı yapmamak | `TrafikIsigi` değişimi `IsikGozlemcisi` arayüzüyle bildirir. `OlayGunlugu` hep dinler, `YesilSayaci` istatistik açılınca eklenir, kapanınca çıkarılır |
| [Factory Method](src/patterns/factory/) | Yeni araç türünü mevcut fabrikaları değiştirmeden eklemek | `AracFabrikasi` ortak adımları tutar, `ArabaFabrikasi` ve `OtobusFabrikasi` aracı üretir |
| [Facade](src/patterns/facade/) | Arayüzün alt sınıfları tek tek yönetmemesi | `KavsakArayuzu` simülasyonu, saati, komut geçmişini ve istatistiği birkaç basit metotta toplar |
| [Command](src/patterns/command/) | Kullanıcı işlemlerini saklayıp geri alabilmek | Her işlem `calistir()` ve `geriAl()` metotları olan bir nesnedir, `KomutGecmisi` bunları saklar |
| [Adapter](src/patterns/adapter/) | Birbirine benzemeyen 3D ışık modellerini aynı şekilde kullanmak | Sahne sadece `goster(renk)` çağırır, her modelin adaptörü bunu kendi lambalarına çevirir |

## 3D modeller

`public/models/` klasöründeki GLB dosyaları kullanılır.
