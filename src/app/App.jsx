import { useMemo, useState } from "react";
import "./App.css";

import { Input } from "../components/ui/Input.jsx";
import { Button } from "../components/ui/Button.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Pagination } from "../components/shared/Pagination.jsx";
import { Select } from "../components/shared/Select.jsx";
import { Table, Td } from "../components/shared/Table.jsx";
import { IconEye, IconGear, IconFilter, IconPlus } from "../assets";
import { POSITION_OPTIONS, USERS_TOTAL, usersMock } from "../data/users.js";

export default function App() {
  const [page, setPage] = useState(1);
  const pages = 30000;

  const [sort, setSort] = useState({ key: "id", dir: "asc" });
  const [rows, setRows] = useState(usersMock);

  const [openSelectId, setOpenSelectId] = useState(null);

  const shownFrom = (page - 1) * 20 + 1;
  const shownTo = page * 20;

  const sortedRows = useMemo(() => {
    const arr = [...rows];
    arr.sort((a, b) => {
      const va = a[sort.key];
      const vb = b[sort.key];
      if (va === vb) return 0;
      const res = String(va).localeCompare(String(vb), "ru", { numeric: true });
      return sort.dir === "asc" ? res : -res;
    });
    return arr;
  }, [rows, sort]);

  function toggleSort(key) {
    setSort((prev) => {
      if (prev.key !== key) return { key, dir: "asc" };
      return { key, dir: prev.dir === "asc" ? "desc" : "asc" };
    });
  }

  const cols = [
    {
      key: "id",
      title: "ID",
      width: 90,
      onSort: () => toggleSort("id"),
      sort: { active: sort.key === "id", dir: sort.dir },
    },
    {
      key: "role",
      title: "Роль ⓘ",
      width: 170,
      onSort: () => toggleSort("role"),
      sort: { active: sort.key === "role", dir: sort.dir },
    },
    {
      key: "name",
      title: "Имя",
      width: 190,
      onSort: () => toggleSort("name"),
      sort: { active: sort.key === "name", dir: sort.dir },
    },
    {
      key: "login",
      title: "Логин",
      width: 190,
      onSort: () => toggleSort("login"),
      sort: { active: sort.key === "login", dir: sort.dir },
    },
    {
      key: "position",
      title: "Должность",
      width: 260,
      onSort: () => toggleSort("position"),
      sort: { active: sort.key === "position", dir: sort.dir },
    },
    {
      key: "contacts",
      title: "Контакты",
      width: 140,
      onSort: () => toggleSort("contacts"),
      sort: { active: sort.key === "contacts", dir: sort.dir },
    },
    {
      key: "email",
      title: "Почта",
      width: 220,
      onSort: () => toggleSort("email"),
      sort: { active: sort.key === "email", dir: sort.dir },
    },
    {
      key: "phone",
      title: "Телефон",
      width: 200,
      onSort: () => toggleSort("phone"),
      sort: { active: sort.key === "phone", dir: sort.dir },
    },
    {
      key: "city",
      title: "Город",
      width: 220,
      onSort: () => toggleSort("city"),
      sort: { active: sort.key === "city", dir: sort.dir },
    },
  ];

  return (
    <div className="page">
      <div className="shell">
        <p>
          Данные <span className="breadcrumb__current">/ Пользователи</span>
        </p>

        <h1 className="title">Пользователи</h1>

        {/* top bar */}
        <div className="topbar">
          <Input placeholder="Найти пользователя" rightIcon={<IconEye />} />
          <div className="topbar__icons">
            <IconButton aria-label="settings">
              <IconGear />
            </IconButton>
            <IconButton aria-label="filter">
              <IconFilter />
            </IconButton>
          </div>
          <div className="topbar__cta">
            <Button leftIcon={<IconPlus />} className="is-accent">
              Добавить пользователя
            </Button>
          </div>
        </div>

        <div className="tableWrap">
          <Table
            columns={cols}
            rows={sortedRows}
            renderRow={(r) => (
              <>
                <Td width={90}>
                  <span className="idPill">{r.id}</span>
                </Td>

                <Td width={170}>
                  <div className="roleCell">
                    <span className="kebab" aria-hidden="true">
                      ⋮
                    </span>
                    <span className="textStrong">{r.role}</span>
                  </div>
                </Td>
                <Td width={190}>{r.name}</Td>
                <Td width={190}>{r.login}</Td>

                <Td width={260}>
                  <Select
                    value={r.position}
                    options={POSITION_OPTIONS}
                    open={openSelectId === r.id}
                    onOpenChange={(v) => setOpenSelectId(v ? r.id : null)}
                    onChange={(v) => {
                      setRows((prev) =>
                        prev.map((x) =>
                          x.id === r.id ? { ...x, position: v } : x,
                        ),
                      );
                    }}
                  />
                </Td>

                <Td width={140}>
                  <span className="muted">{r.contacts}</span>
                </Td>
                <Td width={220}>{r.email}</Td>
                <Td width={200}>{r.phone}</Td>
                <Td width={220}>{r.city}</Td>
              </>
            )}
          />
        </div>

        {/* bottom bar */}
        <div className="bottom">
          <Pagination page={page} pages={pages} onChange={setPage} />
          <div className="total">
            Показано {shownFrom}-{shownTo} из{" "}
            {USERS_TOTAL.toLocaleString("ru-RU")} пользователей
          </div>
        </div>

        <footer className="footer">
          <div className="footer__col">
            <a className="footer__link" href="#">
              Информация
            </a>
            <a className="footer__link" href="#">
              Поддержка
            </a>
          </div>
          <div className="footer__col">
            <a className="footer__link" href="#">
              Пользователи
            </a>
            <a className="footer__link" href="#">
              Клиенты
            </a>
          </div>
          <div className="footer__col">
            <a className="footer__link" href="#">
              Реклама
            </a>
            <a className="footer__link" href="#">
              Настройки куки
            </a>
          </div>
          <div className="footer__col">
            <a className="footer__link" href="#">
              Условия
            </a>
            <a className="footer__link" href="#">
              Главная
            </a>
          </div>
          <div className="footer__right">
            <a className="footer__link" href="#">
              Политика конфиденциальности
            </a>
          </div>
        </footer>

        <div className="footerTag">@test</div>
      </div>
    </div>
  );
}
