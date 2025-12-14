function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import { c as _c } from "react/compiler-runtime";
import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, BarChart2, ShieldAlert, Activity, Layers, ArrowRight, CheckCircle, Users, Database, Globe, Lock, Cpu, FileText, TrendingUp, PieChart, Menu, Search, Bell, User, Monitor, Code, Calculator, List, AlertTriangle, Car, Home, CreditCard, Banknote, MessageSquare, PhoneCall, RefreshCw, CheckSquare, Zap, Eye, Filter } from 'lucide-react';

// --- Reusable UI Components ---
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var Card = function Card(t0) {
  var $ = _c(3);
  var children = t0.children,
    t1 = t0.className;
  var className = t1 === undefined ? "" : t1;
  var t2 = "bg-white rounded-xl shadow-md border border-slate-200 p-6 ".concat(className);
  var t3;
  if ($[0] !== children || $[1] !== t2) {
    t3 = /*#__PURE__*/_jsx("div", {
      className: t2,
      children: children
    });
    $[0] = children;
    $[1] = t2;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  return t3;
};
var Badge = function Badge(t0) {
  var $ = _c(3);
  var children = t0.children,
    t1 = t0.color;
  var color = t1 === undefined ? "blue" : t1;
  var colors = {
    blue: "bg-blue-100 text-blue-800",
    red: "bg-red-100 text-red-800",
    green: "bg-green-100 text-green-800",
    orange: "bg-orange-100 text-orange-800",
    purple: "bg-purple-100 text-purple-800",
    slate: "bg-slate-100 text-slate-800",
    emerald: "bg-emerald-100 text-emerald-800"
  };
  var t2 = "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ".concat(colors[color] || colors.blue);
  var t3;
  if ($[0] !== children || $[1] !== t2) {
    t3 = /*#__PURE__*/_jsx("span", {
      className: t2,
      children: children
    });
    $[0] = children;
    $[1] = t2;
    $[2] = t3;
  } else {
    t3 = $[2];
  }
  return t3;
};

// --- Custom Chart Components ---

var DonutChart = function DonutChart(t0) {
  var $ = _c(17);
  var value = t0.value,
    label = t0.label,
    sublabel = t0.sublabel,
    t1 = t0.color;
  var color = t1 === undefined ? "#ef4444" : t1;
  var circumference = 2 * Math.PI * 35;
  var offset = circumference - value / 100 * circumference;
  var t2;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = /*#__PURE__*/_jsx("circle", {
      cx: "50",
      cy: "50",
      r: 35,
      stroke: "#e2e8f0",
      strokeWidth: "8",
      fill: "transparent"
    });
    $[0] = t2;
  } else {
    t2 = $[0];
  }
  var t3;
  if ($[1] !== color || $[2] !== offset) {
    t3 = /*#__PURE__*/_jsxs("svg", {
      width: "100",
      height: "100",
      className: "transform -rotate-90",
      children: [t2, /*#__PURE__*/_jsx("circle", {
        cx: "50",
        cy: "50",
        r: 35,
        stroke: color,
        strokeWidth: "8",
        fill: "transparent",
        strokeDasharray: circumference,
        strokeDashoffset: offset,
        strokeLinecap: "round"
      })]
    });
    $[1] = color;
    $[2] = offset;
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  var t4;
  if ($[4] !== value) {
    t4 = /*#__PURE__*/_jsx("div", {
      className: "absolute inset-0 flex flex-col items-center justify-center text-slate-700",
      children: /*#__PURE__*/_jsxs("span", {
        className: "text-xl font-bold",
        children: [value, "%"]
      })
    });
    $[4] = value;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  var t5;
  if ($[6] !== label) {
    t5 = /*#__PURE__*/_jsx("p", {
      className: "font-bold text-slate-800 text-xs",
      children: label
    });
    $[6] = label;
    $[7] = t5;
  } else {
    t5 = $[7];
  }
  var t6;
  if ($[8] !== sublabel) {
    t6 = /*#__PURE__*/_jsx("p", {
      className: "text-[10px] text-slate-500",
      children: sublabel
    });
    $[8] = sublabel;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  var t7;
  if ($[10] !== t5 || $[11] !== t6) {
    t7 = /*#__PURE__*/_jsxs("div", {
      className: "mt-1 text-center",
      children: [t5, t6]
    });
    $[10] = t5;
    $[11] = t6;
    $[12] = t7;
  } else {
    t7 = $[12];
  }
  var t8;
  if ($[13] !== t3 || $[14] !== t4 || $[15] !== t7) {
    t8 = /*#__PURE__*/_jsxs("div", {
      className: "flex flex-col items-center justify-center relative",
      children: [t3, t4, t7]
    });
    $[13] = t3;
    $[14] = t4;
    $[15] = t7;
    $[16] = t8;
  } else {
    t8 = $[16];
  }
  return t8;
};

// --- Presentation Component ---

export default function App() {
  var $ = _c(20);
  var _useState = useState(0),
    _useState2 = _slicedToArray(_useState, 2),
    currentSlide = _useState2[0],
    setCurrentSlide = _useState2[1];
  var _useState3 = useState("PL"),
    _useState4 = _slicedToArray(_useState3, 2),
    drillTab = _useState4[0],
    setDrillTab = _useState4[1];
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = /*#__PURE__*/_jsx(Users, {
      size: 16
    });
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  var t1;
  if ($[1] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = /*#__PURE__*/_jsx(Car, {
      size: 16
    });
    $[1] = t1;
  } else {
    t1 = $[1];
  }
  var t2;
  if ($[2] === Symbol["for"]("react.memo_cache_sentinel")) {
    t2 = /*#__PURE__*/_jsx(CreditCard, {
      size: 16
    });
    $[2] = t2;
  } else {
    t2 = $[2];
  }
  var t3;
  if ($[3] === Symbol["for"]("react.memo_cache_sentinel")) {
    t3 = /*#__PURE__*/_jsx(Home, {
      size: 16
    });
    $[3] = t3;
  } else {
    t3 = $[3];
  }
  var productData = {
    PL: {
      name: "Personal Loan",
      icon: t0,
      count: "11,950",
      health: 40,
      defaultRate: "15.3%",
      dti: "16.28",
      drivers: [{
        label: "Affordability Stress (DTI)",
        value: 99.6,
        color: "bg-red-500"
      }, {
        label: "Collateral/Credit",
        value: 0,
        color: "bg-slate-300"
      }],
      spotlightId: "PL_8998254",
      spotlightScore: "767",
      spotlightMetric: "Affordability Flag = 1",
      spotlightIssue: "DTI reached 45% (Critical)",
      scriptTitle: "Payment Relief / Term Extension",
      scriptBody: "Agent: 'We can extend your terms, so your monthly repayment drops starting next month. That is equivalent to a $75 savings right now. Does that help?'",
      customerResponse: "Customer: 'Yes, I can do that.'"
    },
    VL: {
      name: "Vehicle Loan",
      icon: t1,
      count: "6,215",
      health: 7,
      defaultRate: "21.4%",
      dti: "N/A",
      drivers: [{
        label: "Collateral Stress (LTV)",
        value: 100,
        color: "bg-red-600"
      }, {
        label: "Inquiry Stress",
        value: 9.2,
        color: "bg-orange-400"
      }, {
        label: "Affordability",
        value: 0,
        color: "bg-slate-300"
      }],
      spotlightId: "VL_611526",
      spotlightScore: "680",
      spotlightMetric: "Collateral Flag = 1",
      spotlightIssue: "LTV > 110% (Underwater)",
      scriptTitle: "Refinance Opportunity",
      scriptBody: "Agent: 'You qualify to lower your monthly payment by refinancing to a longer term. Want me to run the numbers?'",
      customerResponse: "Customer: 'Yes, please run the numbers.'"
    },
    CC: {
      name: "Credit Card",
      icon: t2,
      count: "30,402",
      health: 42,
      defaultRate: "23.1%",
      dti: "N/A",
      drivers: [{
        label: "High Utilization",
        value: 17.7,
        color: "bg-orange-500"
      }, {
        label: "Affordability/Collateral",
        value: 0,
        color: "bg-slate-300"
      }],
      spotlightId: "CC_98214",
      spotlightScore: "620",
      spotlightMetric: "High Utilization Flag = 1",
      spotlightIssue: "Utilization > 90%",
      scriptTitle: "Credit Line Freeze / Consolidation",
      scriptBody: "Agent: 'I noticed high utilization on your card. We can offer a balance transfer to a fixed-rate installment loan to save on interest.'",
      customerResponse: "Customer: 'That sounds safer.'"
    },
    Mortgage: {
      name: "Mortgage",
      icon: t3,
      count: "342",
      health: 32,
      defaultRate: "9.1%",
      dti: "34.15",
      drivers: [{
        label: "Affordability Stress",
        value: 100,
        color: "bg-red-600"
      }, {
        label: "Inquiry Stress",
        value: 51.2,
        color: "bg-orange-500"
      }, {
        label: "Collateral",
        value: 0,
        color: "bg-slate-300"
      }],
      spotlightId: "MTG_55102",
      spotlightScore: "710",
      spotlightMetric: "Inquiry Flag = 1",
      spotlightIssue: "3 Hard Inquiries in 14 days",
      scriptTitle: "Modification Program Review",
      scriptBody: "Agent: 'Due to recent inquiry activity, we should review your eligibility for our Loan Modification Program to prevent delinquency.'",
      customerResponse: "Customer: 'Okay, let's review.'"
    }
  };
  var t4;
  if ($[4] !== currentSlide) {
    t4 = [currentSlide];
    $[4] = currentSlide;
    $[5] = t4;
  } else {
    t4 = $[5];
  }
  useEffect(function () {
    var handleKeyDown = function handleKeyDown(e) {
      if (e.key === "ArrowRight") {
        nextSlide();
      }
      if (e.key === "ArrowLeft") {
        prevSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return function () {
      return window.removeEventListener("keydown", handleKeyDown);
    };
  }, t4);
  var slides = [{
    id: "title",
    render: _temp
  }, {
    id: "agenda",
    render: _temp3
  }, {
    id: "problem",
    render: _temp4
  }, {
    id: "variables",
    render: _temp5
  }, {
    id: "architecture",
    render: _temp6
  }, {
    id: "math",
    render: _temp7
  }, {
    id: "dashboard_exec",
    render: _temp8
  }, {
    id: "dashboard_drill",
    render: function render() {
      return /*#__PURE__*/_jsxs("div", {
        className: "h-full bg-slate-100 flex flex-col overflow-hidden",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "bg-slate-900 text-white p-3 flex justify-between items-center shadow-md z-20",
          children: [/*#__PURE__*/_jsx("div", {
            className: "bg-slate-800 px-4 py-1 rounded text-xs text-slate-400",
            children: "oracle-cloud/risk-dashboard"
          }), /*#__PURE__*/_jsxs("div", {
            className: "flex items-center bg-slate-800 px-3 py-1 rounded border border-slate-700",
            children: [/*#__PURE__*/_jsx(Search, {
              size: 14,
              className: "text-slate-400 mr-2"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-400 italic",
              children: "Search by Account ID..."
            })]
          }), /*#__PURE__*/_jsx("div", {
            className: "w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-xs font-bold",
            children: "NP"
          })]
        }), /*#__PURE__*/_jsxs("div", {
          className: "flex flex-1 overflow-hidden",
          children: [/*#__PURE__*/_jsxs("div", {
            className: "w-56 bg-white border-r border-slate-200 p-4 flex flex-col",
            children: [/*#__PURE__*/_jsxs("div", {
              className: "mb-6 font-bold text-lg flex items-center text-slate-800",
              children: [/*#__PURE__*/_jsx(Activity, {
                className: "text-red-600 mr-2"
              }), " RiskOS"]
            }), /*#__PURE__*/_jsxs("div", {
              className: "space-y-1",
              children: [/*#__PURE__*/_jsx("div", {
                className: "px-3 py-2 text-slate-500 rounded text-sm hover:bg-slate-50",
                children: "Executive Cockpit"
              }), /*#__PURE__*/_jsx("div", {
                className: "px-3 py-2 bg-red-50 text-red-700 rounded text-sm font-medium",
                children: "Drill Down"
              })]
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "flex-1 p-8 overflow-y-auto",
            children: [/*#__PURE__*/_jsxs("div", {
              className: "flex justify-between items-center mb-6",
              children: [/*#__PURE__*/_jsx("h2", {
                className: "text-2xl font-bold text-slate-800",
                children: "Diagnostic Analytics"
              }), /*#__PURE__*/_jsx("div", {
                className: "flex space-x-2 bg-white p-1 rounded-lg border border-slate-200",
                children: Object.keys(productData).map(function (key) {
                  return /*#__PURE__*/_jsxs("button", {
                    onClick: function onClick() {
                      return setDrillTab(key);
                    },
                    className: "px-3 py-1 rounded text-xs font-bold flex items-center transition-colors ".concat(drillTab === key ? "bg-slate-800 text-white shadow" : "text-slate-500 hover:bg-slate-50"),
                    children: [/*#__PURE__*/_jsx("span", {
                      className: "mr-1",
                      children: productData[key].icon
                    }), key]
                  }, key);
                })
              })]
            }), /*#__PURE__*/_jsxs("div", {
              className: "grid grid-cols-2 gap-6 mb-6",
              children: [/*#__PURE__*/_jsxs(Card, {
                children: [/*#__PURE__*/_jsxs("div", {
                  className: "flex justify-between items-start mb-4",
                  children: [/*#__PURE__*/_jsx("h3", {
                    className: "font-bold text-slate-700 text-lg",
                    children: productData[drillTab].name
                  }), /*#__PURE__*/_jsxs(Badge, {
                    color: "red",
                    children: ["Health: ", productData[drillTab].health]
                  })]
                }), /*#__PURE__*/_jsxs("div", {
                  className: "grid grid-cols-3 gap-2 mb-6 text-center",
                  children: [/*#__PURE__*/_jsxs("div", {
                    className: "bg-slate-50 p-2 rounded",
                    children: [/*#__PURE__*/_jsx("div", {
                      className: "text-xs text-slate-500 uppercase",
                      children: "Default Rate"
                    }), /*#__PURE__*/_jsx("div", {
                      className: "font-bold text-slate-800",
                      children: productData[drillTab].defaultRate
                    })]
                  }), /*#__PURE__*/_jsxs("div", {
                    className: "bg-slate-50 p-2 rounded",
                    children: [/*#__PURE__*/_jsx("div", {
                      className: "text-xs text-slate-500 uppercase",
                      children: "Total Count"
                    }), /*#__PURE__*/_jsx("div", {
                      className: "font-bold text-slate-800",
                      children: productData[drillTab].count
                    })]
                  }), /*#__PURE__*/_jsxs("div", {
                    className: "bg-slate-50 p-2 rounded",
                    children: [/*#__PURE__*/_jsx("div", {
                      className: "text-xs text-slate-500 uppercase",
                      children: "Avg DTI"
                    }), /*#__PURE__*/_jsx("div", {
                      className: "font-bold text-slate-800",
                      children: productData[drillTab].dti
                    })]
                  })]
                }), /*#__PURE__*/_jsx("h4", {
                  className: "text-xs font-bold text-slate-500 uppercase mb-3",
                  children: "Top Stress Flags"
                }), /*#__PURE__*/_jsx("div", {
                  className: "space-y-4",
                  children: productData[drillTab].drivers.map(_temp9)
                })]
              }), /*#__PURE__*/_jsxs(Card, {
                className: "bg-emerald-50 border-emerald-200 flex flex-col relative overflow-hidden",
                children: [/*#__PURE__*/_jsxs("div", {
                  className: "flex items-center mb-4 z-10 justify-between",
                  children: [/*#__PURE__*/_jsxs("div", {
                    className: "flex items-center",
                    children: [/*#__PURE__*/_jsx(User, {
                      className: "text-emerald-700 mr-2",
                      size: 20
                    }), /*#__PURE__*/_jsx("h3", {
                      className: "font-bold text-emerald-900",
                      children: "Single Account View"
                    })]
                  }), /*#__PURE__*/_jsx(Badge, {
                    color: "emerald",
                    children: "Live Example"
                  })]
                }), /*#__PURE__*/_jsxs("div", {
                  className: "bg-white p-4 rounded-lg shadow-sm border border-emerald-100 z-10 mb-4",
                  children: [/*#__PURE__*/_jsxs("div", {
                    className: "flex items-center justify-between border-b border-emerald-50 pb-2 mb-2",
                    children: [/*#__PURE__*/_jsxs("span", {
                      className: "text-xs font-bold text-slate-500 uppercase flex items-center",
                      children: ["ID: ", productData[drillTab].spotlightId]
                    }), /*#__PURE__*/_jsxs("span", {
                      className: "text-xs text-slate-500",
                      children: ["Score: ", /*#__PURE__*/_jsx("strong", {
                        children: productData[drillTab].spotlightScore || "N/A"
                      })]
                    })]
                  }), /*#__PURE__*/_jsxs("div", {
                    className: "mb-3",
                    children: [/*#__PURE__*/_jsxs("div", {
                      className: "text-xs text-red-500 font-bold bg-red-50 px-2 py-1 rounded inline-block mb-1",
                      children: ["Flag: ", productData[drillTab].spotlightMetric]
                    }), /*#__PURE__*/_jsx("p", {
                      className: "text-xs text-slate-500",
                      children: productData[drillTab].spotlightIssue
                    })]
                  }), /*#__PURE__*/_jsxs("div", {
                    className: "bg-slate-50 p-2 rounded border border-slate-100",
                    children: [/*#__PURE__*/_jsx("h4", {
                      className: "text-[10px] font-bold text-slate-400 uppercase mb-1",
                      children: "Recommended Action Script:"
                    }), /*#__PURE__*/_jsxs("p", {
                      className: "text-sm text-emerald-800 font-medium italic",
                      children: ["\"", productData[drillTab].scriptBody, "\""]
                    })]
                  })]
                }), /*#__PURE__*/_jsx("div", {
                  className: "mt-auto z-10",
                  children: /*#__PURE__*/_jsxs("p", {
                    className: "text-xs text-emerald-700 leading-tight",
                    children: [/*#__PURE__*/_jsx("strong", {
                      children: "Logic:"
                    }), " The dashboard identified this specific customer from the Master Sheet based on their unique risk flags and served this script to the agent."]
                  })
                })]
              })]
            })]
          })]
        })]
      });
    }
  }, {
    id: "results",
    render: _temp10
  }, {
    id: "future",
    render: _temp11
  }, {
    id: "value",
    render: _temp12
  }, {
    id: "end",
    render: _temp13
  }];
  var nextSlide = function nextSlide() {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };
  var prevSlide = function prevSlide() {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };
  var t5 = "flex-grow relative overflow-hidden";
  var t6 = slides[currentSlide].render();
  var t7;
  if ($[6] !== t6) {
    t7 = /*#__PURE__*/_jsx("div", {
      className: t5,
      children: t6
    });
    $[6] = t6;
    $[7] = t7;
  } else {
    t7 = $[7];
  }
  var t8;
  if ($[8] === Symbol["for"]("react.memo_cache_sentinel")) {
    t8 = /*#__PURE__*/_jsx("span", {
      className: "text-xs text-slate-500 font-mono",
      children: "ORACLE INTERNAL // CONFIDENTIAL"
    });
    $[8] = t8;
  } else {
    t8 = $[8];
  }
  var t9 = currentSlide === 0;
  var t10 = "p-2 rounded-lg transition-all ".concat(currentSlide === 0 ? "text-slate-600 cursor-not-allowed" : "bg-slate-800 hover:bg-slate-700 text-white");
  var t11;
  if ($[9] === Symbol["for"]("react.memo_cache_sentinel")) {
    t11 = /*#__PURE__*/_jsx(ChevronLeft, {
      size: 20
    });
    $[9] = t11;
  } else {
    t11 = $[9];
  }
  var t12;
  if ($[10] !== prevSlide || $[11] !== t10 || $[12] !== t9) {
    t12 = /*#__PURE__*/_jsx("button", {
      onClick: prevSlide,
      disabled: t9,
      className: t10,
      children: t11
    });
    $[10] = prevSlide;
    $[11] = t10;
    $[12] = t9;
    $[13] = t12;
  } else {
    t12 = $[13];
  }
  var t13 = currentSlide === slides.length - 1;
  var t14 = "p-2 rounded-lg transition-all ".concat(currentSlide === slides.length - 1 ? "text-slate-600 cursor-not-allowed" : "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/50");
  var t15;
  if ($[14] === Symbol["for"]("react.memo_cache_sentinel")) {
    t15 = /*#__PURE__*/_jsx(ChevronRight, {
      size: 20
    });
    $[14] = t15;
  } else {
    t15 = $[14];
  }
  var t16;
  if ($[15] !== nextSlide || $[16] !== t13 || $[17] !== t14) {
    t16 = /*#__PURE__*/_jsx("button", {
      onClick: nextSlide,
      disabled: t13,
      className: t14,
      children: t15
    });
    $[15] = nextSlide;
    $[16] = t13;
    $[17] = t14;
    $[18] = t16;
  } else {
    t16 = $[18];
  }
  var t17;
  if ($[19] === Symbol["for"]("react.memo_cache_sentinel")) {
    t17 = /*#__PURE__*/_jsx("p", {
      className: "mt-4 text-slate-500 text-sm",
      children: "Interactive Slide Deck \u2022 Use Arrow Keys to Navigate"
    });
    $[19] = t17;
  } else {
    t17 = $[19];
  }
  return /*#__PURE__*/_jsxs("div", {
    className: "flex flex-col items-center justify-center min-h-screen bg-neutral-900 p-8 font-sans",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "w-full max-w-7xl aspect-video bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col relative ring-1 ring-slate-800",
      children: [t7, /*#__PURE__*/_jsxs("div", {
        className: "bg-slate-900 text-white p-4 flex justify-between items-center border-t border-slate-800",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "flex items-center space-x-4",
          children: [/*#__PURE__*/_jsx("div", {
            className: "flex space-x-1 opacity-50",
            children: slides.map(function (_, idx_0) {
              return /*#__PURE__*/_jsx("div", {
                className: "h-1 rounded-full transition-all duration-300 ".concat(currentSlide === idx_0 ? "w-8 bg-red-500" : "w-2 bg-slate-600")
              }, idx_0);
            })
          }), t8]
        }), /*#__PURE__*/_jsxs("div", {
          className: "flex items-center space-x-4",
          children: [t12, /*#__PURE__*/_jsxs("span", {
            className: "text-sm font-bold text-slate-400 w-16 text-center",
            children: [currentSlide + 1, " / ", slides.length]
          }), t16]
        })]
      })]
    }), t17]
  });
}
function _temp13() {
  return /*#__PURE__*/_jsxs("div", {
    className: "h-full flex flex-col justify-center items-center bg-slate-50 text-center",
    children: [/*#__PURE__*/_jsx("h1", {
      className: "text-5xl font-bold text-slate-900 mb-6",
      children: "Thank You"
    }), /*#__PURE__*/_jsx("p", {
      className: "text-xl text-slate-600 mb-8",
      children: "Questions?"
    }), /*#__PURE__*/_jsx("div", {
      className: "flex space-x-4",
      children: /*#__PURE__*/_jsxs("div", {
        className: "px-6 py-3 bg-white border rounded shadow-sm",
        children: [/*#__PURE__*/_jsx("span", {
          className: "block font-bold text-slate-800",
          children: "Nikhil Pratap Singh"
        }), /*#__PURE__*/_jsx("span", {
          className: "text-xs text-slate-500",
          children: "Developer"
        })]
      })
    })]
  });
}
function _temp12() {
  return /*#__PURE__*/_jsxs("div", {
    className: "h-full px-16 py-12 flex flex-col bg-slate-900 text-white overflow-y-auto",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "mb-12 text-center",
      children: [/*#__PURE__*/_jsx("h2", {
        className: "text-4xl font-bold mb-4",
        children: "Commercial Impact"
      }), /*#__PURE__*/_jsx("p", {
        className: "text-xl text-slate-400",
        children: "Why Oracle should scale this pilot"
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "grid grid-cols-3 gap-8",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "bg-slate-800 p-8 rounded-2xl border border-slate-700",
        children: [/*#__PURE__*/_jsx(TrendingUp, {
          size: 32,
          className: "text-green-400 mb-4"
        }), /*#__PURE__*/_jsx("h3", {
          className: "text-2xl font-bold mb-4",
          children: "Speed"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-slate-400",
          children: "Reduced reporting latency from 30 days to Real-Time."
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "bg-slate-800 p-8 rounded-2xl border border-slate-700",
        children: [/*#__PURE__*/_jsx(Globe, {
          size: 32,
          className: "text-blue-400 mb-4"
        }), /*#__PURE__*/_jsx("h3", {
          className: "text-2xl font-bold mb-4",
          children: "Scalability"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-slate-400",
          children: "Product-agnostic schema resellable to any client bank."
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "bg-slate-800 p-8 rounded-2xl border border-slate-700",
        children: [/*#__PURE__*/_jsx(FileText, {
          size: 32,
          className: "text-red-400 mb-4"
        }), /*#__PURE__*/_jsx("h3", {
          className: "text-2xl font-bold mb-4",
          children: "Clarity"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-slate-400",
          children: "Moves from Black Box scores to Explainable Stress Drivers."
        })]
      })]
    })]
  });
}
function _temp11() {
  return /*#__PURE__*/_jsxs("div", {
    className: "h-full px-16 py-12 flex flex-col bg-slate-50 overflow-y-auto",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "mb-8",
      children: [/*#__PURE__*/_jsx(Badge, {
        color: "purple",
        children: "Roadmap"
      }), /*#__PURE__*/_jsx("h2", {
        className: "text-3xl font-bold text-slate-900 mt-2",
        children: "Future Evolution"
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "grid grid-cols-2 gap-8",
      children: [/*#__PURE__*/_jsxs(Card, {
        children: [/*#__PURE__*/_jsx(TrendingUp, {
          className: "text-blue-600 mb-4",
          size: 32
        }), /*#__PURE__*/_jsx("h3", {
          className: "text-xl font-bold mb-2",
          children: "Phase 2: Real-Time Streaming"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-slate-600",
          children: "Move from Batch CSV ingestion to Transactional API. Detect risk based on live spending behavior (e.g., gambling transactions)."
        })]
      }), /*#__PURE__*/_jsxs(Card, {
        children: [/*#__PURE__*/_jsx(Globe, {
          className: "text-green-600 mb-4",
          size: 32
        }), /*#__PURE__*/_jsx("h3", {
          className: "text-xl font-bold mb-2",
          children: "Phase 3: SMB Expansion"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-slate-600",
          children: "Adapt the 'Master Sheet' schema to include Small Business Lending (Line of Credit, Equipment Finance)."
        })]
      })]
    })]
  });
}
function _temp10() {
  return /*#__PURE__*/_jsxs("div", {
    className: "h-full px-16 py-12 flex flex-col bg-white overflow-y-auto",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "mb-8",
      children: [/*#__PURE__*/_jsx(Badge, {
        color: "green",
        children: "Project Goal Achieved"
      }), /*#__PURE__*/_jsx("h2", {
        className: "text-3xl font-bold text-slate-900 mt-2",
        children: "Transforming the Credit Lifecycle"
      }), /*#__PURE__*/_jsx("p", {
        className: "text-slate-500",
        children: "How the \"LOB Health Dashboard\" changes the outcome (Before vs. After)"
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "w-full max-w-5xl",
      children: [/*#__PURE__*/_jsx("div", {
        className: "bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm",
        children: /*#__PURE__*/_jsxs("table", {
          className: "w-full text-left",
          children: [/*#__PURE__*/_jsx("thead", {
            className: "bg-slate-900 text-white",
            children: /*#__PURE__*/_jsxs("tr", {
              children: [/*#__PURE__*/_jsx("th", {
                className: "p-4 text-xs font-bold uppercase w-1/4",
                children: "Product Line"
              }), /*#__PURE__*/_jsx("th", {
                className: "p-4 text-xs font-bold uppercase w-1/4 opacity-70",
                children: "Legacy View (The \"What\")"
              }), /*#__PURE__*/_jsx("th", {
                className: "p-4 text-xs font-bold uppercase w-1/4 text-yellow-400",
                children: "LOB Insight (The \"Why\")"
              }), /*#__PURE__*/_jsx("th", {
                className: "p-4 text-xs font-bold uppercase w-1/4 text-green-400",
                children: "Lifecycle Improvement (The \"How\")"
              })]
            })
          }), /*#__PURE__*/_jsxs("tbody", {
            className: "divide-y divide-slate-100 text-sm",
            children: [/*#__PURE__*/_jsxs("tr", {
              className: "bg-slate-50/50",
              children: [/*#__PURE__*/_jsxs("td", {
                className: "p-4 font-bold text-slate-800 flex items-center",
                children: [/*#__PURE__*/_jsx(Users, {
                  size: 16,
                  className: "mr-2 text-slate-400"
                }), " Personal Loan"]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-slate-500",
                children: ["High Default Rate (15.3%)", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs text-slate-400 italic",
                  children: "\"Too risky, write it off\""
                })]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-slate-800 font-bold border-l-4 border-l-red-500 pl-4 bg-red-50",
                children: ["Affordability Stress (99%)", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs font-normal text-red-600",
                  children: "Borrower DTI is too high"
                })]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-emerald-800 font-bold border-l-4 border-l-emerald-500 pl-4 bg-emerald-50",
                children: ["Term Extension", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs font-normal text-emerald-600",
                  children: "Lower monthly pmt prevents default"
                })]
              })]
            }), /*#__PURE__*/_jsxs("tr", {
              className: "bg-white",
              children: [/*#__PURE__*/_jsxs("td", {
                className: "p-4 font-bold text-slate-800 flex items-center",
                children: [/*#__PURE__*/_jsx(Car, {
                  size: 16,
                  className: "mr-2 text-slate-400"
                }), " Vehicle Loan"]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-slate-500",
                children: ["High Default Rate (21.4%)", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs text-slate-400 italic",
                  children: "\"Sent to collections\""
                })]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-slate-800 font-bold border-l-4 border-l-red-500 pl-4 bg-red-50",
                children: ["Collateral Stress (100%)", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs font-normal text-red-600",
                  children: "Asset is underwater (LTV)"
                })]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-emerald-800 font-bold border-l-4 border-l-emerald-500 pl-4 bg-emerald-50",
                children: ["Refinance / Repo Avoidance", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs font-normal text-emerald-600",
                  children: "Restructure loan vs. seize asset"
                })]
              })]
            }), /*#__PURE__*/_jsxs("tr", {
              className: "bg-slate-50/50",
              children: [/*#__PURE__*/_jsxs("td", {
                className: "p-4 font-bold text-slate-800 flex items-center",
                children: [/*#__PURE__*/_jsx(CreditCard, {
                  size: 16,
                  className: "mr-2 text-slate-400"
                }), " Credit Card"]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-slate-500",
                children: ["Delinquency Spike (23.1%)", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs text-slate-400 italic",
                  children: "\"Cut credit limit\""
                })]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-slate-800 font-bold border-l-4 border-l-orange-500 pl-4 bg-orange-50",
                children: ["Utilization Stress (17.7%)", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs font-normal text-orange-600",
                  children: "Revolving debt trap"
                })]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-emerald-800 font-bold border-l-4 border-l-emerald-500 pl-4 bg-emerald-50",
                children: ["Credit Line Freeze / Consolidation", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs font-normal text-emerald-600",
                  children: "Stop exposure, restructure debt"
                })]
              })]
            }), /*#__PURE__*/_jsxs("tr", {
              className: "bg-white",
              children: [/*#__PURE__*/_jsxs("td", {
                className: "p-4 font-bold text-slate-800 flex items-center",
                children: [/*#__PURE__*/_jsx(Home, {
                  size: 16,
                  className: "mr-2 text-slate-400"
                }), " Mortgage"]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-slate-500",
                children: ["Rising Delinquency", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs text-slate-400 italic",
                  children: "\"Wait for payment\""
                })]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-slate-800 font-bold border-l-4 border-l-orange-500 pl-4 bg-orange-50",
                children: ["Inquiry Stress (51%)", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs font-normal text-orange-600",
                  children: "Desperate credit seeking"
                })]
              }), /*#__PURE__*/_jsxs("td", {
                className: "p-4 text-emerald-800 font-bold border-l-4 border-l-emerald-500 pl-4 bg-emerald-50",
                children: ["Loan Modification", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("span", {
                  className: "text-xs font-normal text-emerald-600",
                  children: "Intervene before missed payment"
                })]
              })]
            })]
          })]
        })
      }), /*#__PURE__*/_jsx(Card, {
        className: "mt-8 bg-blue-900 border-none text-white p-6",
        children: /*#__PURE__*/_jsxs("div", {
          className: "flex items-start",
          children: [/*#__PURE__*/_jsx(CheckSquare, {
            className: "text-green-400 mr-4 mt-1",
            size: 32
          }), /*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("h3", {
              className: "font-bold text-lg text-white mb-2",
              children: "Oracle Partner Value: The Early Warning System (EWS)"
            }), /*#__PURE__*/_jsxs("p", {
              className: "text-blue-100 text-sm leading-relaxed",
              children: ["\"This dashboard solves the 'Rear-View Mirror' problem. By unifying data across ", /*#__PURE__*/_jsx("strong", {
                children: "Credit Cards, Personal Loans, Vehicles, and Mortgages"
              }), ", Oracle's partners can now see the ", /*#__PURE__*/_jsx("strong", {
                children: "Explainable View"
              }), " of risk.", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("br", {}), "We identify borrower stress ", /*#__PURE__*/_jsx("strong", {
                children: "early"
              }), " (via Stress Flags), understand the ", /*#__PURE__*/_jsx("strong", {
                children: "reason"
              }), " (e.g., Affordability vs. Collateral), and enable agents to act with ", /*#__PURE__*/_jsx("strong", {
                children: "clear, timely interventions"
              }), " (e.g., Refinancing) to save the relationship and the capital.\""]
            })]
          })]
        })
      })]
    })]
  });
}
function _temp9(driver, idx) {
  return /*#__PURE__*/_jsxs("div", {
    children: [/*#__PURE__*/_jsxs("div", {
      className: "flex justify-between text-xs mb-1",
      children: [/*#__PURE__*/_jsx("span", {
        children: driver.label
      }), /*#__PURE__*/_jsxs("span", {
        className: "font-bold text-slate-700",
        children: [driver.value, "%"]
      })]
    }), /*#__PURE__*/_jsx("div", {
      className: "w-full bg-slate-100 h-2 rounded overflow-hidden",
      children: /*#__PURE__*/_jsx("div", {
        className: "h-full rounded ".concat(driver.color),
        style: {
          width: "".concat(driver.value, "%")
        }
      })
    })]
  }, idx);
}
function _temp8() {
  return /*#__PURE__*/_jsxs("div", {
    className: "h-full bg-slate-100 flex flex-col overflow-hidden",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "bg-slate-900 text-white p-3 flex justify-between items-center shadow-md z-20",
      children: [/*#__PURE__*/_jsx("div", {
        className: "flex items-center space-x-3",
        children: /*#__PURE__*/_jsx("div", {
          className: "bg-slate-800 px-4 py-1 rounded text-xs text-slate-400",
          children: "oracle-cloud/risk-dashboard"
        })
      }), /*#__PURE__*/_jsx("div", {
        className: "w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-xs font-bold",
        children: "NP"
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "flex flex-1 overflow-hidden",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "w-56 bg-white border-r border-slate-200 p-4 flex flex-col",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "mb-6 font-bold text-lg flex items-center text-slate-800",
          children: [/*#__PURE__*/_jsx(Activity, {
            className: "text-red-600 mr-2"
          }), " RiskOS"]
        }), /*#__PURE__*/_jsxs("div", {
          className: "space-y-1",
          children: [/*#__PURE__*/_jsx("div", {
            className: "px-3 py-2 bg-red-50 text-red-700 rounded text-sm font-medium",
            children: "Executive Cockpit"
          }), /*#__PURE__*/_jsx("div", {
            className: "px-3 py-2 text-slate-500 rounded text-sm hover:bg-slate-50",
            children: "Drill Down"
          })]
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "flex-1 p-8 overflow-y-auto",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "flex justify-between items-center mb-6",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-2xl font-bold text-slate-800",
            children: "Portfolio Health"
          }), /*#__PURE__*/_jsx(Badge, {
            color: "green",
            children: "Live Data"
          })]
        }), /*#__PURE__*/_jsxs("div", {
          className: "grid grid-cols-4 gap-4 mb-8",
          children: [/*#__PURE__*/_jsxs(Card, {
            className: "py-4 border-l-4 border-l-orange-500",
            children: [/*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-500 uppercase font-bold",
              children: "Health Index"
            }), /*#__PURE__*/_jsx("div", {
              className: "text-3xl font-bold text-orange-500 mt-1",
              children: "20.0"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-400",
              children: "Low Score = High Risk"
            })]
          }), /*#__PURE__*/_jsxs(Card, {
            className: "py-4",
            children: [/*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-500 uppercase font-bold",
              children: "Total Loans"
            }), /*#__PURE__*/_jsx("div", {
              className: "text-3xl font-bold text-slate-700 mt-1",
              children: "37,795"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-400",
              children: "Active Accounts"
            })]
          }), /*#__PURE__*/_jsxs(Card, {
            className: "py-4 border-l-4 border-l-red-500",
            children: [/*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-500 uppercase font-bold",
              children: "High Pressure Vol"
            }), /*#__PURE__*/_jsx("div", {
              className: "text-3xl font-bold text-red-600 mt-1",
              children: "20.1%"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-red-400",
              children: "Critical Risk Band"
            })]
          }), /*#__PURE__*/_jsxs(Card, {
            className: "py-4",
            children: [/*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-500 uppercase font-bold",
              children: "Avg Default Rate"
            }), /*#__PURE__*/_jsx("div", {
              className: "text-3xl font-bold text-slate-700 mt-1",
              children: "~20%"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-400",
              children: "Weighted Avg"
            })]
          })]
        }), /*#__PURE__*/_jsxs("div", {
          className: "grid grid-cols-2 gap-6",
          children: [/*#__PURE__*/_jsxs(Card, {
            children: [/*#__PURE__*/_jsx("h3", {
              className: "font-bold mb-4",
              children: "Risk Distribution"
            }), /*#__PURE__*/_jsxs("div", {
              className: "flex justify-around items-center h-40",
              children: [/*#__PURE__*/_jsxs("div", {
                className: "text-center",
                children: [/*#__PURE__*/_jsx("div", {
                  className: "text-4xl font-bold text-red-600",
                  children: "20.1%"
                }), /*#__PURE__*/_jsx("div", {
                  className: "text-xs uppercase font-bold text-slate-500 mt-1",
                  children: "Critical"
                })]
              }), /*#__PURE__*/_jsxs("div", {
                className: "text-center opacity-50",
                children: [/*#__PURE__*/_jsx("div", {
                  className: "text-4xl font-bold text-slate-400",
                  children: "79.9%"
                }), /*#__PURE__*/_jsx("div", {
                  className: "text-xs uppercase font-bold text-slate-500 mt-1",
                  children: "Safe / Watch"
                })]
              })]
            })]
          }), /*#__PURE__*/_jsxs(Card, {
            children: [/*#__PURE__*/_jsx("h3", {
              className: "font-bold mb-2",
              children: "AI Narrative"
            }), /*#__PURE__*/_jsxs("p", {
              className: "text-sm text-slate-600 leading-relaxed italic",
              children: ["\"", /*#__PURE__*/_jsx("strong", {
                children: "Alert:"
              }), " Overall Health Index is Critical (20.0). High Pressure volume has reached 20.1%. Primary drivers are Collateral Stress in Auto Loans and Affordability Stress in Personal Loans. Immediate intervention required.\""]
            })]
          })]
        })]
      })]
    })]
  });
}
function _temp7() {
  return /*#__PURE__*/_jsxs("div", {
    className: "h-full px-16 py-12 flex flex-col bg-white overflow-y-auto",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "mb-8",
      children: [/*#__PURE__*/_jsx(Badge, {
        color: "slate",
        children: "Methodology"
      }), /*#__PURE__*/_jsx("h2", {
        className: "text-3xl font-bold text-slate-900 mt-2",
        children: "Composite Scoring Engine"
      }), /*#__PURE__*/_jsx("p", {
        className: "text-slate-500",
        children: "How we compare 'Apples to Oranges' (Mortgage vs Cards)"
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "grid grid-cols-2 gap-8 mb-8",
      children: [/*#__PURE__*/_jsxs(Card, {
        children: [/*#__PURE__*/_jsx("h3", {
          className: "text-lg font-bold mb-3",
          children: "1. Min-Max Normalization"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-sm text-slate-600 mb-4",
          children: "Scaling raw features to 0-1 range."
        }), /*#__PURE__*/_jsx("div", {
          className: "bg-slate-100 p-3 rounded font-mono text-xs text-slate-700",
          children: "X_scaled = (X - X_min) / (X_max - X_min)"
        })]
      }), /*#__PURE__*/_jsxs(Card, {
        children: [/*#__PURE__*/_jsx("h3", {
          className: "text-lg font-bold mb-3",
          children: "2. Product-Aware Weighting"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-sm text-slate-600 mb-4",
          children: "Different weights for different products."
        }), /*#__PURE__*/_jsxs("ul", {
          className: "text-sm space-y-1",
          children: [/*#__PURE__*/_jsxs("li", {
            children: ["\u2022 ", /*#__PURE__*/_jsx("strong", {
              children: "Card:"
            }), " High weight on Utilization"]
          }), /*#__PURE__*/_jsxs("li", {
            children: ["\u2022 ", /*#__PURE__*/_jsx("strong", {
              children: "Mortgage:"
            }), " High weight on LTV"]
          })]
        })]
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "bg-blue-50 p-6 rounded-xl border border-blue-100",
      children: [/*#__PURE__*/_jsx("h3", {
        className: "text-xl font-bold text-blue-900 mb-4",
        children: "Dynamic Banding Logic"
      }), /*#__PURE__*/_jsxs("div", {
        className: "flex items-center space-x-1 w-full text-center text-white text-xs font-bold",
        children: [/*#__PURE__*/_jsx("div", {
          className: "flex-1 bg-green-500 py-2 rounded-l",
          children: "LOW ( < q50 )"
        }), /*#__PURE__*/_jsx("div", {
          className: "flex-1 bg-yellow-500 py-2",
          children: "MED ( q50 - q80 )"
        }), /*#__PURE__*/_jsx("div", {
          className: "flex-1 bg-orange-500 py-2",
          children: "HIGH ( q80 - q90 )"
        }), /*#__PURE__*/_jsx("div", {
          className: "flex-1 bg-red-600 py-2 rounded-r",
          children: "CRITICAL ( > q90 )"
        })]
      }), /*#__PURE__*/_jsx("p", {
        className: "text-center text-slate-500 text-xs mt-3 italic",
        children: "Bands are calculated using live quantiles of the score distribution, not fixed numbers."
      })]
    })]
  });
}
function _temp6() {
  return /*#__PURE__*/_jsxs("div", {
    className: "h-full px-16 py-12 flex flex-col bg-slate-50 overflow-y-auto",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "mb-10 flex justify-between items-end",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx(Badge, {
          color: "purple",
          children: "System Design"
        }), /*#__PURE__*/_jsx("h2", {
          className: "text-3xl font-bold text-slate-900 mt-2",
          children: "End-to-End Pipeline"
        })]
      }), /*#__PURE__*/_jsx("p", {
        className: "text-slate-400 text-sm italic",
        children: "Ref: Figure 5.1 Final Report"
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "flex flex-col space-y-6",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm",
        children: [/*#__PURE__*/_jsx("div", {
          className: "w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold",
          children: "1"
        }), /*#__PURE__*/_jsxs("div", {
          className: "flex-1",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "font-bold text-slate-800",
            children: "Raw Data Ingestion"
          }), /*#__PURE__*/_jsx("p", {
            className: "text-sm text-slate-500",
            children: "Ingest disparate CSVs: Credit Card, Personal Loan, Auto, Mortgage."
          })]
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "flex justify-center",
        children: /*#__PURE__*/_jsx(ArrowRight, {
          className: "text-slate-300 transform rotate-90"
        })
      }), /*#__PURE__*/_jsxs("div", {
        className: "flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm",
        children: [/*#__PURE__*/_jsx("div", {
          className: "w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold",
          children: "2"
        }), /*#__PURE__*/_jsxs("div", {
          className: "flex-1",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "font-bold text-slate-800",
            children: "Engineering Layer (Python/ETL)"
          }), /*#__PURE__*/_jsx("p", {
            className: "text-sm text-slate-500",
            children: "Handle BOM, Normalize Line Endings (\\r\\n), Handle Nulls (e.g., PL has no LTV)."
          })]
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "flex justify-center",
        children: /*#__PURE__*/_jsx(ArrowRight, {
          className: "text-slate-300 transform rotate-90"
        })
      }), /*#__PURE__*/_jsxs("div", {
        className: "flex items-center space-x-4 p-4 bg-indigo-50 border border-indigo-200 rounded-lg shadow-md",
        children: [/*#__PURE__*/_jsx("div", {
          className: "w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold",
          children: "3"
        }), /*#__PURE__*/_jsxs("div", {
          className: "flex-1",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "font-bold text-indigo-900",
            children: "The \"Master Sheet\" (MASTER CLASS.csv)"
          }), /*#__PURE__*/_jsx("p", {
            className: "text-sm text-indigo-700",
            children: "Unified Schema containing Identity, Base Drivers, and Calculated Stress Flags."
          })]
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "flex justify-center",
        children: /*#__PURE__*/_jsx(ArrowRight, {
          className: "text-slate-300 transform rotate-90"
        })
      }), /*#__PURE__*/_jsxs("div", {
        className: "flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm",
        children: [/*#__PURE__*/_jsx("div", {
          className: "w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold",
          children: "4"
        }), /*#__PURE__*/_jsxs("div", {
          className: "flex-1",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "font-bold text-slate-800",
            children: "Visualization Layer (React)"
          }), /*#__PURE__*/_jsx("p", {
            className: "text-sm text-slate-500",
            children: "Executive Dashboard & Drill-Down Views."
          })]
        })]
      })]
    })]
  });
}
function _temp5() {
  return /*#__PURE__*/_jsxs("div", {
    className: "h-full px-16 py-12 flex flex-col bg-white overflow-y-auto",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "mb-8",
      children: [/*#__PURE__*/_jsx(Badge, {
        color: "blue",
        children: "Data Engineering"
      }), /*#__PURE__*/_jsx("h2", {
        className: "text-3xl font-bold text-slate-900 mt-2",
        children: "Input Variables & Logic"
      }), /*#__PURE__*/_jsx("p", {
        className: "text-slate-500",
        children: "The raw ingredients powering the 'Master Sheet'"
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "grid grid-cols-2 gap-8",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsxs("h3", {
          className: "text-lg font-bold text-slate-800 mb-4 flex items-center",
          children: [/*#__PURE__*/_jsx(Database, {
            size: 18,
            className: "mr-2"
          }), " Base Risk Drivers (Raw)"]
        }), /*#__PURE__*/_jsxs("div", {
          className: "bg-slate-50 rounded-lg p-4 border border-slate-200 space-y-3",
          children: [/*#__PURE__*/_jsxs("div", {
            className: "flex justify-between border-b border-slate-200 pb-2",
            children: [/*#__PURE__*/_jsx("span", {
              className: "font-mono text-sm text-slate-700",
              children: "dti"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-500",
              children: "Debt-to-Income Ratio"
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "flex justify-between border-b border-slate-200 pb-2",
            children: [/*#__PURE__*/_jsx("span", {
              className: "font-mono text-sm text-slate-700",
              children: "utilization_ratio"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-500",
              children: "Credit Card Usage %"
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "flex justify-between border-b border-slate-200 pb-2",
            children: [/*#__PURE__*/_jsx("span", {
              className: "font-mono text-sm text-slate-700",
              children: "ltv"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-500",
              children: "Loan-to-Value (Secured)"
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "flex justify-between border-b border-slate-200 pb-2",
            children: [/*#__PURE__*/_jsx("span", {
              className: "font-mono text-sm text-slate-700",
              children: "fico"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-slate-500",
              children: "Bureau Score (300-850)"
            })]
          })]
        })]
      }), /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsxs("h3", {
          className: "text-lg font-bold text-red-800 mb-4 flex items-center",
          children: [/*#__PURE__*/_jsx(Cpu, {
            size: 18,
            className: "mr-2"
          }), " Engineered Stress Flags (Computed)"]
        }), /*#__PURE__*/_jsxs("div", {
          className: "bg-red-50 rounded-lg p-4 border border-red-100 space-y-3",
          children: [/*#__PURE__*/_jsxs("div", {
            className: "flex justify-between border-b border-red-200 pb-2",
            children: [/*#__PURE__*/_jsx("span", {
              className: "font-mono text-sm text-red-900 font-bold",
              children: "affordability_stress"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-red-700",
              children: "Triggered if DTI > Threshold"
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "flex justify-between border-b border-red-200 pb-2",
            children: [/*#__PURE__*/_jsx("span", {
              className: "font-mono text-sm text-red-900 font-bold",
              children: "collateral_stress"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-red-700",
              children: "Triggered if LTV > Threshold (Underwater)"
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "flex justify-between border-b border-red-200 pb-2",
            children: [/*#__PURE__*/_jsx("span", {
              className: "font-mono text-sm text-red-900 font-bold",
              children: "credit_stress"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-red-700",
              children: "Triggered by Score Drop / Derog"
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "flex justify-between",
            children: [/*#__PURE__*/_jsx("span", {
              className: "font-mono text-sm text-red-900 font-bold",
              children: "inquiry_stress"
            }), /*#__PURE__*/_jsx("span", {
              className: "text-xs text-red-700",
              children: "Spike in recent credit seeking"
            })]
          })]
        })]
      })]
    })]
  });
}
function _temp4() {
  return /*#__PURE__*/_jsxs("div", {
    className: "h-full px-16 py-12 flex flex-col bg-slate-50 overflow-y-auto",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "mb-8",
      children: [/*#__PURE__*/_jsx(Badge, {
        color: "red",
        children: "The Challenge"
      }), /*#__PURE__*/_jsx("h2", {
        className: "text-3xl font-bold text-slate-900 mt-2",
        children: "Why Current Reporting Fails"
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "grid grid-cols-3 gap-6",
      children: [/*#__PURE__*/_jsxs(Card, {
        className: "border-l-4 border-l-red-500",
        children: [/*#__PURE__*/_jsx(Activity, {
          className: "text-red-500 mb-4",
          size: 32
        }), /*#__PURE__*/_jsx("h3", {
          className: "text-xl font-bold mb-2",
          children: "Reactive (\"Rear-View\")"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-slate-600 text-sm",
          children: "Banks rely on lagging indicators. By the time a default appears on a report, the capital is already lost."
        })]
      }), /*#__PURE__*/_jsxs(Card, {
        className: "border-l-4 border-l-orange-500",
        children: [/*#__PURE__*/_jsx(Database, {
          className: "text-orange-500 mb-4",
          size: 32
        }), /*#__PURE__*/_jsx("h3", {
          className: "text-xl font-bold mb-2",
          children: "Data Silos"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-slate-600 text-sm",
          children: "Mortgage teams don't see Credit Card data. There is no unified view of a customer's total financial health."
        })]
      }), /*#__PURE__*/_jsxs(Card, {
        className: "border-l-4 border-l-slate-500",
        children: [/*#__PURE__*/_jsx(ShieldAlert, {
          className: "text-slate-500 mb-4",
          size: 32
        }), /*#__PURE__*/_jsx("h3", {
          className: "text-xl font-bold mb-2",
          children: "The \"Why\" Gap"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-slate-600 text-sm",
          children: "Traditional scores tell us WHO is risky, but not WHY (Root Cause). Ops teams cannot choose the right intervention."
        })]
      })]
    })]
  });
}
function _temp3() {
  return /*#__PURE__*/_jsxs("div", {
    className: "h-full px-16 py-12 flex flex-col bg-slate-50 overflow-y-auto",
    children: [/*#__PURE__*/_jsx("div", {
      className: "mb-8 border-b pb-4",
      children: /*#__PURE__*/_jsx("h2", {
        className: "text-3xl font-bold text-slate-900",
        children: "Agenda"
      })
    }), /*#__PURE__*/_jsx("div", {
      className: "grid grid-cols-2 gap-6",
      children: ["The 'Rear-View Mirror' Problem", "Solution Architecture & Pipeline", "Data Variables & Ingestion", "The 'Master Sheet' Logic", "Scoring Engine Methodology", "Live Dashboard: Executive View", "Live Dashboard: Single Customer Drill-Down", "Project Outcome: Lifecycle Impact", "Commercial Value Prop"].map(_temp2)
    })]
  });
}
function _temp2(item, i) {
  return /*#__PURE__*/_jsxs("div", {
    className: "flex items-center p-4 bg-white rounded-lg shadow-sm border border-slate-200",
    children: [/*#__PURE__*/_jsx("div", {
      className: "w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-bold mr-4",
      children: i + 1
    }), /*#__PURE__*/_jsx("span", {
      className: "text-lg text-slate-700 font-medium",
      children: item
    })]
  }, i);
}
function _temp() {
  return /*#__PURE__*/_jsxs("div", {
    className: "h-full flex flex-col justify-center items-start px-16 bg-slate-900 text-white relative overflow-hidden",
    children: [/*#__PURE__*/_jsx("div", {
      className: "absolute top-0 right-0 w-1/2 h-full bg-slate-800 skew-x-12 transform translate-x-20 opacity-50"
    }), /*#__PURE__*/_jsx("div", {
      className: "z-10 mb-6",
      children: /*#__PURE__*/_jsx(Badge, {
        color: "red",
        children: "CONFIDENTIAL - ORACLE INTERNAL REVIEW"
      })
    }), /*#__PURE__*/_jsxs("h1", {
      className: "z-10 text-6xl font-bold leading-tight mb-4 tracking-tight",
      children: ["LOB Health ", /*#__PURE__*/_jsx("span", {
        className: "text-red-500",
        children: "Dashboard"
      })]
    }), /*#__PURE__*/_jsx("h2", {
      className: "z-10 text-2xl text-slate-300 font-light max-w-2xl mb-8",
      children: "Next-Gen Credit Lifecycle Reporting using AI & Analytics"
    }), /*#__PURE__*/_jsxs("div", {
      className: "z-10 flex items-center space-x-6 mt-8 border-t border-slate-700 pt-8",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("p", {
          className: "text-xs text-slate-400 uppercase tracking-widest font-bold",
          children: "Presenter"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-lg font-medium",
          children: "Nikhil Pratap Singh"
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "h-10 w-px bg-slate-700"
      }), /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("p", {
          className: "text-xs text-slate-400 uppercase tracking-widest font-bold",
          children: "Role"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-lg font-medium",
          children: "Developer & Analyst"
        })]
      })]
    })]
  });
}