import datetime
from tests.common import AppTest, wait_js
from tests.common_browser import PlatformTests

LANGS = ["fr", "en", "lb", "de", "pt", "it", "es"]


# (country, label, synthetic value, must also be masked without the label)
TAX_SAMPLES = (
    ('AL', 'NUP', 'J12345678L', 0),
    ('AL', 'NUIS', 'K12345678L', 0),
    ('AD', 'NRT', 'A-123456-Z', 0),
    ('AR', 'CUIT', '20-10563145-8', 1),
    ('AT', 'UID', 'ATU12345678', 1),
    ('AU', 'ABN', '51 824 753 556', 0),
    ('AU', 'TFN', '123456782', 0),
    ('BY', 'УНП', '190000000', 0),
    ('BE', 'National identification number', '85.07.30-033.28', 1),
    ('BA', 'JIB', '4200000000000', 0),
    ('BG', 'EGN', '7523169263', 0),
    ('BR', 'CPF', '111.444.777-35', 1),
    ('BR', 'CNPJ', '11.222.333/0001-81', 1),
    ('BR', 'RG', '12.345.678-9', 0),
    ('CA', 'SIN', '046 454 286', 0),
    ('CA', 'BN', '123456789', 0),
    ('CL', 'RUT', '12.345.678-5', 1),
    ('CN', '身份证号码', '11010519491231002X', 1),
    ('CO', 'NIT', '900.123.456-7', 1),
    ('CO', 'cédula de ciudadanía', '1020304050', 0),
    ('CR', 'cédula jurídica', '3-101-123456', 0),
    ('HR', 'OIB', '69435151530', 0),
    ('CZ', 'rodné číslo', '736028/5163', 0),
    ('DK', 'CPR', '010180-1234', 1),
    ('DO', 'RNC', '131246796', 0),
    ('EC', 'RUC', '1790085783001', 0),
    ('SV', 'NIT', '0614-050707-104-8', 0),
    ('EE', 'isikukood', '37605030299', 0),
    ('FI', 'henkilötunnus', '131052-308T', 1),
    ('FR', 'numéro de sécurité sociale', '1 84 12 76 451 089 46', 0),
    ('DE', 'Steuer-IdNr', '36 574 261 809', 0),
    ('GR', 'AFM', '094259216', 0),
    ('GT', 'NIT', '1234567-8', 0),
    ('HK', 'HKID', 'A123456(3)', 1),
    ('HU', 'adószám', '12345676-2-41', 0),
    ('IS', 'Kennitala', '120174-3399', 1),
    ('IN', 'Aadhaar', '2345 6789 0123', 1),
    ('IN', 'PAN', 'ABCPE1234F', 1),
    ('ID', 'NIK', '3171234567890001', 0),
    ('IR', 'national ID number', '012-345678-9', 0),
    ('IE', 'PPS Number', '1234567TA', 1),
    ('IL', 'identity number', '123456782', 0),
    ('IT', 'codice fiscale', 'RSSMRA85T10A562S', 1),
    ('JP', 'My Number', '1234 5678 9012', 0),
    ('KZ', 'IIN', '850101300123', 0),
    ('KW', 'personal number', '285010112345', 0),
    ('LV', 'personas kods', '010180-12345', 1),
    ('LT', 'asmens kodas', '38001010005', 0),
    ('LU', 'matricule', '1975071212345', 1),
    ('MY', 'NRIC No.', '850101-14-5677', 1),
    ('MX', 'CURP', 'BADD110313HCMLNS09', 1),
    ('MX', 'RFC', 'GODE561231GR8', 1),
    ('MD', 'IDNP', '2004012345678', 0),
    ('ME', 'JMBG', '0101990500006', 0),
    ('NL', 'BSN', '111222333', 0),
    ('NZ', 'IRD', '49-091-850', 0),
    ('NG', 'TIN', '12345678-0001', 0),
    ('MK', 'ЕДБ', '4030000000000', 0),
    ('NO', 'fødselsnummer', '01019012345', 0),
    ('NO', 'orgnr', '988077917 MVA', 0),
    ('PK', 'CNIC', '12345-1234567-1', 1),
    ('PY', 'RUC', '80012345-6', 0),
    ('PE', 'RUC', '20512333797', 0),
    ('PH', 'TIN', '123-456-789-000', 0),
    ('PL', 'PESEL', '44051401359', 0),
    ('PT', 'NIF', '509 442 013', 1),
    ('PT', 'cartão de cidadão', '12345678 9 ZZ4', 0),
    ('PT', 'NISS', '11234567890', 0),
    ('RO', 'CNP', '1900101123456', 0),
    ('RU', 'ИНН', '7707083893', 0),
    ('RU', 'СНИЛС', '112-233-445 95', 0),
    ('SM', 'C.O.E.', '12345', 0),
    ('SA', 'TIN', '300000000000003', 0),
    ('RS', 'PIB', '101134702', 0),
    ('SG', 'NRIC', 'S1234567D', 1),
    ('SI', 'EMŠO', '0101006500006', 0),
    ('ZA', 'ID number', '8001015009087', 0),
    ('KR', '주민등록번호', '900101-1234567', 1),
    ('ES', 'DNI', '12345678Z', 1),
    ('ES', 'NIE', 'X-1234567-L', 1),
    ('LK', 'NIC', '853400123V', 0),
    ('SE', 'personnummer', '811228-9874', 1),
    ('CH', 'AHV-Nr.', '756.1234.5678.97', 1),
    ('CH', 'TVA', 'CHE-116.281.710', 1),
    ('TW', '統編', '04595257', 0),
    ('TW', 'national ID number', 'A123456789', 1),
    ('TH', 'identification number', '1-2345-67890-12-1', 1),
    ('TR', 'T.C. Kimlik No', '10000000146', 0),
    ('UA', 'РНОКПП', '1759013776', 0),
    ('AE', 'identity number', '784-1980-1234567-1', 1),
    ('GB', 'NINO', 'AB 12 34 56 C', 1),
    ('GB', 'UTR', '1234567890', 0),
    ('GB', 'NHS number', '943-476-5919', 0),
    ('US', 'SSN', '123-45-6789', 1),
    ('US', 'EIN', '12-3456789', 1),
    ('UY', 'RUT', '211003420017', 0),
    ('UZ', 'СТИР', '200000000', 0),
    ('VE', 'RIF', 'J-12345678-9', 1),
    ('VN', 'national ID number', '001080012345', 0),
    ('ZW', 'ID number', '12 345678 A00', 0),
)


class ActabrefTests(PlatformTests, AppTest):
    def test_footer_year_follows_the_clock_and_never_goes_back(self):
        page = self.open()
        for now, shown in ((datetime.datetime(2027, 1, 1, 12), "2027"), (datetime.datetime(2025, 6, 1, 12), "2026")):
            page.clock.set_fixed_time(now)
            page.reload()
            wait_js(page, "window.Alpine !== undefined")
            self.assertEqual(page.inner_text("footer .year"), shown)
        self.assertEqual(self.problems, [])

    def test_each_language_sample_yields_every_section(self):
        page = self.open()
        for index, code in enumerate(LANGS):
            brief = page.evaluate(f"ActaEngine.analyze(SAMPLES[{index}])")
            for key in ("summary", "decisions", "actions", "risks", "questions"):
                self.assertTrue(brief[key], f"{code}: {key}")
            self.assertTrue(any(a["due"] for a in brief["actions"]), f"{code}: due date")

    def test_owner_due_date_and_priority(self):
        page = self.open()
        action = page.evaluate("ActaEngine.analyze('Security team to complete the DPIA review by 15 January 2027.').actions[0]")
        self.assertEqual((action["owner"], action["due"], action["priority"]), ("Security team", "15 January 2027", "medium"))

    def test_sensitive_values_are_masked(self):
        page = self.open()
        text = page.evaluate("ActaEngine.redact('Mail ana@example.com, IBAN LU28 0019 4006 4475 0000, tel +352 621 123 456.')")
        self.assertEqual(text, "Mail [email], IBAN [IBAN], tel [phone].")

    def test_csv_blocks_formula_injection(self):
        page = self.open()
        csv = page.evaluate("""ActaEngine.toCsv({decisions:[], risks:[], questions:[], actions:[{type:'action',text:'=HYPERLINK(1)',owner:'',due:'',priority:'low'}]})""")
        self.assertIn("\"'=HYPERLINK(1)\"", csv)

    def test_pasted_markup_is_shown_as_text(self):
        page = self.open()
        page.fill("#raw", "Action: <img src=x onerror=alert(1)> will ship.")
        page.click("#generate")
        self.assertEqual(page.locator("#actions img").count(), 0)
        self.assertEqual(self.problems, [])

    def test_sample_button_fills_the_brief_and_nothing_is_stored(self):
        page = self.open(locale="en-GB")
        page.click("#sample")
        self.assertGreater(page.locator("#actions li").count(), 0)
        self.assertEqual(page.evaluate("Object.keys(localStorage).filter(k => k !== 'actabref.lang').length"), 0)

    def test_redaction_covers_accented_mail_iban_and_phone_formats(self):
        page = self.open()
        out = page.evaluate("""ActaEngine.redact('josé.müller@exemple.lu lu280019400644750000 00352 621 123 456 (11) 98888-7777 2026-12-16')""")
        self.assertEqual(out, "[email] [IBAN] [phone] [phone] 2026-12-16")

    def test_negated_statements_are_not_risks_or_decisions(self):
        page = self.open()
        kinds = page.evaluate("""['There is no risk.', 'We have not decided yet.', 'Keine Risiken gefunden.', 'The release is at risk.', 'We decided to ship.']
          .map(t => { const b = ActaEngine.analyze(t); return b.risks.length * 10 + b.decisions.length; })""")
        self.assertEqual(kinds, [0, 0, 0, 10, 1])

    def test_mail_domains_and_versions_are_not_owners_or_dates(self):
        page = self.open()
        item = page.evaluate("ActaEngine.analyze('We must send version 1.2.10 to ana@acme.com.', {redact: false}).actions[0]")
        self.assertEqual((item["owner"], item["due"]), ("", ""))

    def test_hostile_and_huge_input_stays_inert_and_fast(self):
        page = self.open()
        millis = page.evaluate("""(() => { const t0 = performance.now();
          for (const s of ['a'.repeat(100000), 'a.'.repeat(50000), '1 '.repeat(50000), '+1'.repeat(50000), 'A '.repeat(50000), '@'.repeat(100000), '(12) '.repeat(20000)])
            ActaEngine.analyze(s, {redact: true});
          return performance.now() - t0; })()""")
        self.assertLess(millis, 10000)
        page.fill("#raw", "<img src=x onerror=alert(1)> We must <script>alert(2)</script> act.")
        page.click("#generate")
        page.wait_for_selector("#actions")
        self.assertEqual(page.locator("#actions img, #actions script, #summary img").count(), 0)
        self.assertEqual(self.problems, [])


    def test_brazilian_identifiers_are_masked(self):
        page = self.open()
        redact = lambda text: page.evaluate("t => ActaEngine.redact(t)", text)
        self.assertEqual(redact("CPF 529.982.247-25 e 52998224725."), "CPF [CPF] e [CPF].")
        self.assertEqual(redact("CNPJ 11.222.333/0001-81 e 11222333000181."), "CNPJ [CNPJ] e [CNPJ].")
        self.assertEqual(redact("Novo 12.ABC.345/01DE-35 e 12ABC34501DE35."), "Novo [CNPJ] e [CNPJ].")
        self.assertEqual(redact("Pedido 12345678901."), "Pedido 12345678901.")

    def test_tax_numbers_are_masked_in_any_label_length_or_grouping(self):
        page = self.open()
        redact = lambda text: page.evaluate("t => ActaEngine.redact(t, false)", text)
        for value in ("NIF 123456789", "NIPC: 509 442 013", "VAT number GB 123 4567 89", "USt-IdNr. DE123456789",
                      "Steuer-ID 12 345 678 901", "TIN 1234", "EIN 12-3456789", "SSN: 123-45-6789",
                      "SIRET 732 829 320 00074", "partita IVA 00743110157", "CUIT 20-12345678-9", "RUT 12.345.678-5",
                      "PAN ABCDE1234F", "ИНН 7707083893", "matricule 1975071212345", "tax id AB-99/8877.66"):
            with self.subTest(value=value):
                out = redact("Ref " + value + " ok.")
                self.assertRegex(out, r"\[(tax ID|NIF)\]")
                self.assertNotRegex(out, r"\d{4}")
        self.assertEqual(redact("O número 123456789 é meu."), "O número [NIF] é meu.")
        for value in ("IVA 1500 EUR", "VAT 23%", "BCE 2026", "Comité de 16 de dezembro de 2026.",
                      "Orçamento 125000 EUR.", "pan 1234 in the kitchen", "Ticket 123456780."):
            with self.subTest(value=value):
                self.assertEqual(redact(value), value)

    def test_identifiers_by_country_are_masked_with_and_without_label(self):
        page = self.open()
        redact = lambda text: page.evaluate("t => ActaEngine.redact(t)", text)
        for country, label, value, bare in TAX_SAMPLES:
            with self.subTest(country=country, label=label):
                out = redact(f"x {label}: {value} y")
                self.assertRegex(out, r"\[(tax ID|NIF|CPF|CNPJ)\]")
                self.assertNotRegex(out, r"\d{3}")
            if bare:
                with self.subTest(country=country, bare=value):
                    self.assertNotRegex(redact(f"x {value} y"), r"\d{4}")
        for value in ("Reunião 2026-12-17 às 10:30.", "Período 2026-2027.", "Total 1 250 000,00 EUR.", "Versão 3.17.6.",
                      "Art. 6(1)(f) do RGPD.", "Anos 2024 2025 2026.", "PIB 125000 milhões.", "ICE 1234 chega às 10h.", "The BIN 4571 range.", "RUN 5000 iterations.",
                      "RG 2024/1234 do tribunal.", "UID 1001 no Linux.", "Ticket INC-2024-00123.", "IP 192.168.100.200.", "Protocolo 20261217-0001.", "Lote 202699-1234.", "ISO 27001:2022.", "Encomenda A123.", "DORA 2022/2554.", "Sala 12-14."):
            with self.subTest(value=value):
                self.assertEqual(redact(value), value)

    def test_long_numbers_are_masked_only_on_request(self):
        page = self.open()
        self.assertEqual(page.evaluate("ActaEngine.redact('Protocolo 202612170001.')"), "Protocolo 202612170001.")
        self.assertEqual(page.evaluate("ActaEngine.redact('Protocolo 202612170001.', true)"), "Protocolo [number].")

    def test_local_phone_formats_are_masked_and_dates_are_not(self):
        page = self.open()
        for text in ("912 345 678", "961234567", "213 456 789", "11 98888-7777", "11988887777", "98888-7777", "11 3333-4444", "621 123 456", "06 12 34 56 78", "0171 2345678", "333 123 4567", "612 34 56 78"):
            self.assertEqual(page.evaluate("t => ActaEngine.redact(t)", f"tel {text}."), "tel [phone].", text)
        keep = "EUR 250 000 000, 213 456 789 €, 2026-12-17, 2026-2027, 15.01.2027, EUR 600 000 000, v1.2.10, ISO 27001:2022"
        self.assertEqual(page.evaluate("t => ActaEngine.redact(t)", keep), keep)

    def test_indirect_owners_in_portuguese_and_french(self):
        page = self.open()
        cases = {"Ficou com a Ana entregar o relatório até sexta.": "Ana", "A Marina ficou responsável pelo teste.": "Marina",
                 "O relatório será entregue pelo Carlos até sexta.": "Carlos", "Marie se charge du plan de reprise.": "Marie",
                 "Le registre sera préparé par Julien.": "Julien", "Cabe à Paula revisar o contrato.": "Paula"}
        for text, owner in cases.items():
            item = page.evaluate("t => ActaEngine.analyze(t).items[0]", text)
            self.assertEqual(item["owner"], owner, text)
        first = page.evaluate("ActaEngine.analyze('Ficou com a Ana entregar o relatório até sexta.').actions[0]")
        self.assertEqual((first["owner"], first["due"]), ("Ana", "até sexta"))

    def test_european_portuguese_actions_and_owners(self):
        page = self.open(locale="pt-PT")
        item = page.evaluate("ActaEngine.analyze('Rui tem de rever o registo até sexta.').actions[0]")
        self.assertEqual((item["owner"], item["due"]), ("Rui", "até sexta"))
        self.assertEqual(page.evaluate("UI.input[4] + '|' + UI.md[4]"), "Texto-fonte|Transferir .md")

    def test_items_can_be_reclassified_before_export(self):
        page = self.open(locale="en-GB")
        page.fill("#raw", "The room was quiet.\nAction: Marie will test.")
        page.click("#generate")
        page.click("#edit")
        page.locator("#notes select").first.select_option("action")
        wait_js(page, "document.querySelectorAll('#actions li').length === 2")
        owner = page.locator("#actions li", has_text="quiet").locator("input")
        owner.fill("Paul")
        owner.press("Tab")
        with page.expect_download() as info:
            page.click("#csv")
        with open(info.value.path(), encoding="utf-8-sig") as handle:
            self.assertIn('"The room was quiet.","Paul"', handle.read())
        self.assertEqual(self.problems, [])

    def test_truncation_is_announced(self):
        page = self.open()
        self.assertFalse(page.is_visible("#truncated"))
        page.fill("#raw", "a" * 100000)
        page.wait_for_selector("#truncated:visible")
        page.fill("#raw", "curto")
        page.wait_for_selector("#truncated", state="hidden")

    def test_legal_notice_does_not_name_the_other_product(self):
        page = self.open()
        page.goto(self.base + "legal")
        self.assertNotIn("Gapwiechter", page.content())
        self.assertIn("Visitors located in Brazil: the LGPD also applies", page.content())

    def test_turning_masking_on_after_generating_updates_the_result(self):
        page = self.open(locale="en-GB")
        page.uncheck("#mask")
        page.fill("#raw", "Action: Marie will write to ana@example.com.")
        page.click("#generate")
        self.assertIn("ana@example.com", page.inner_text("#actions"))
        page.check("#mask")
        wait_js(page, "!document.querySelector('#actions').textContent.includes('ana@example.com')")

    def test_clear_and_regenerate_protect_manual_work(self):
        page = self.open(locale="en-GB")
        page.fill("#raw", "Action: Marie will test.")
        page.click("#generate")
        page.click("#edit")
        owner = page.locator("#actions input")
        owner.fill("Paul")
        owner.press("Tab")
        page.click("#generate")
        self.assertIn("Owner: Paul", page.inner_text("#actions"), "same text keeps the corrections")
        page.fill("#raw", "Action: Marie will test again.")
        page.once("dialog", lambda d: d.dismiss())
        page.click("#generate")
        self.assertIn("Owner: Paul", page.inner_text("#actions"))
        page.once("dialog", lambda d: d.dismiss())
        page.click("#clear")
        self.assertNotEqual(page.input_value("#raw"), "")
        page.once("dialog", lambda d: d.accept())
        page.click("#clear")
        wait_js(page, "document.querySelector('#raw').value === ''")

    def test_owner_without_article_and_more_action_phrasings(self):
        page = self.open()
        first = lambda text: page.evaluate("t => ActaEngine.analyze(t).items[0]", text)
        self.assertEqual(first("O João deve enviar o relatório.")["owner"], "João")
        self.assertEqual(first("A Equipa de Segurança precisa de concluir a AIPD.")["owner"], "Equipa de Segurança")
        for text in ("Precisamos de rever o contrato.", "Il faut tester le plan.", "Es necesario revisar el registro.", "Bisogna aggiornare il registro.", "Ana: enviar o relatório."):
            self.assertEqual(first(text)["type"], "action", text)
        self.assertEqual(first("Ana: enviar o relatório.")["owner"], "Ana")
        self.assertEqual(first("Decidimos avançar com o piloto.")["type"], "decision")
        self.assertEqual(first("Rui deve entregar até 20/12.")["due"], "20/12")
        for text in ("Suporte 24/7 para todos.", "Cerca de 1/2 do orçamento.", "Nota: rever depois."):
            item = first(text)
            self.assertEqual((item["due"], item["owner"]), ("", ""), text)

    def test_result_tabs_filter_on_screen_and_print_everything(self):
        page = self.open(locale="en-GB")
        page.click("#sample")
        page.click('#tabs [data-tab="risks"]')
        self.assertTrue(page.is_visible("#risks"))
        self.assertFalse(page.is_visible("#actions"))
        page.emulate_media(media="print")
        self.assertTrue(page.is_visible("#actions"))

    def test_exports_carry_priority_and_localised_headers(self):
        page = self.open(locale="pt-PT")
        page.click("#sample")
        for button, expected in (("#md", "Prioridade: "), ("#csv", '"Tipo","Texto-fonte","Responsável","Prazo","Prioridade"')):
            with page.expect_download() as info:
                page.click(button)
            with open(info.value.path(), encoding="utf-8-sig") as handle:
                self.assertIn(expected, handle.read())
